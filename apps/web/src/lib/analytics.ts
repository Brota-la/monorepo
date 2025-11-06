import { UAParser } from 'ua-parser-js';
import crypto from 'crypto';

export interface ClickData {
  urlId: string;
  destinationId: string;
  sessionId: string;
  isUnique: boolean;
  adShown: boolean;
  adClicked: boolean;
  device?: string;
  os?: string;
  browser?: string;
  userAgent?: string;
  country?: string;
  region?: string;
  city?: string;
  ipHash?: string;
  referer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
}

// Cria hash seguro do IP para LGPD
export function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip + process.env.IP_SALT).digest('hex');
}

// Gera session ID único baseado em IP + UserAgent
export function generateSessionId(ip: string, userAgent: string): string {
  const data = `${ip}-${userAgent}`;
  return crypto.createHash('md5').update(data).digest('hex');
}

// Extrai informações do dispositivo e navegador
export function parseUserAgent(userAgent: string): {
  device?: string;
  os?: string;
  browser?: string;
} {
  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  return {
    device: result.device.type || 'desktop',
    os: result.os.name ? `${result.os.name} ${result.os.version || ''}`.trim() : undefined,
    browser: result.browser.name ? `${result.browser.name} ${result.browser.version || ''}`.trim() : undefined,
  };
}

// Extrai geolocalização do IP
export function getGeoLocation(ip: string): {
  country?: string;
  region?: string;
  city?: string;
} {
  try {
    // Lazy load geoip-lite to avoid build-time issues
    const geoip = require('geoip-lite');
    const geo = geoip.lookup(ip);
    
    if (!geo) {
      return {};
    }

    return {
      country: geo.country,
      region: geo.region,
      city: geo.city,
    };
  } catch (error) {
    // Gracefully handle if geoip-lite data is not available
    console.warn('GeoIP lookup failed:', error);
    return {};
  }
}

// Extrai parâmetros UTM da URL
export function extractUtmParams(url: string): {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
} {
  try {
    const urlObj = new URL(url);
    
    return {
      utmSource: urlObj.searchParams.get('utm_source') || undefined,
      utmMedium: urlObj.searchParams.get('utm_medium') || undefined,
      utmCampaign: urlObj.searchParams.get('utm_campaign') || undefined,
      utmTerm: urlObj.searchParams.get('utm_term') || undefined,
      utmContent: urlObj.searchParams.get('utm_content') || undefined,
    };
  } catch {
    return {};
  }
}

// Prepara dados completos do clique para salvar no banco
export function prepareClickData(
  urlId: string,
  destinationId: string,
  request: Request,
  adShown: boolean = false,
  adClicked: boolean = false
): ClickData {
  // Extrai IP (considerando proxies)
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0] : '127.0.0.1';
  
  const userAgent = request.headers.get('user-agent') || '';
  const referer = request.headers.get('referer') || undefined;
  
  // Gera session ID
  const sessionId = generateSessionId(ip, userAgent);
  
  // Parse user agent
  const { device, os, browser } = parseUserAgent(userAgent);
  
  // Geolocalização
  const { country, region, city } = getGeoLocation(ip);
  
  // UTM params
  const utmParams = extractUtmParams(request.url);
  
  return {
    urlId,
    destinationId,
    sessionId,
    isUnique: true, // Será verificado no banco
    adShown,
    adClicked,
    device,
    os,
    browser,
    userAgent,
    country,
    region,
    city,
    ipHash: hashIp(ip),
    referer,
    ...utmParams,
  };
}

// Calcula estatísticas agregadas de uma URL
export interface UrlStats {
  totalClicks: number;
  uniqueClicks: number;
  clickRate: number;
  topCountries: { country: string; count: number }[];
  topDevices: { device: string; count: number }[];
  topBrowsers: { browser: string; count: number }[];
  topReferrers: { referer: string; count: number }[];
  clicksByHour: { hour: number; count: number }[];
  clicksByDay: { date: string; count: number }[];
  adImpressions: number;
  adClickRate: number;
}

// Determina se deve mostrar Ad baseado na probabilidade
export function shouldShowAd(probability: number): boolean {
  return Math.random() < probability;
}

// Track a click and save to database
export async function trackClick(
  urlId: string,
  destinationId: string,
  data: {
    userAgent: string
    referer: string
    ip: string
  }
): Promise<void> {
  const { prisma } = await import('./prisma')
  
  // Generate session ID
  const sessionId = generateSessionId(data.ip, data.userAgent)
  
  // Parse user agent
  const { device, os, browser } = parseUserAgent(data.userAgent)
  
  // Get geolocation
  const { country, region, city } = getGeoLocation(data.ip)
  
  // Check if this is a unique click (first time this session visits this URL)
  const existingClick = await prisma.click.findFirst({
    where: {
      urlId,
      sessionId,
    },
  })
  
  const isUnique = !existingClick
  
  // Save click to database
  await prisma.click.create({
    data: {
      urlId,
      destinationId,
      sessionId,
      isUnique,
      adShown: false, // TODO: Implement ad logic
      adClicked: false,
      device,
      os,
      browser,
      userAgent: data.userAgent,
      country,
      region,
      city,
      ipHash: hashIp(data.ip),
      referer: data.referer || undefined,
    },
  })
}
