import { load } from 'cheerio';
import { customAlphabet } from 'nanoid';

const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 4);

// Palavras de contexto baseadas em padrões comuns
// Todas completam a frase "Brota lá..." de forma natural e descontraída
const contextPatterns = {
  youtube: [
    'no-som', 'pra-ouvir', 'pra-ver', 'no-video', 'na-musica',
    'no-canal', 'assistir', 'conferir', 'dar-play'
  ],
  instagram: [
    'no-insta', 'no-feed', 'nas-fotos', 'no-perfil', 'nos-stories',
    'no-reels', 'dar-uma-olhada', 'ver-isso'
  ],
  facebook: ['no-face', 'no-post', 'no-grupo', 'na-pagina'],
  twitter: ['no-twitter', 'no-tweet', 'no-x', 'ver-o-post'],
  eventos: [
    'na-festa', 'no-role', 'no-encontro', 'no-evento',
    'nessa', 'comigo', 'junto', 'se-inscrever'
  ],
  promocoes: [
    'na-promo', 'no-desconto', 'na-oferta', 'na-promocao',
    'pegar-essa', 'aproveitar', 'garantir', 'comprar'
  ],
  urgencia: [
    'agora', 'rapidao', 'corre', 'so-hoje', 'ja',
    'antes-que-acabe', 'nao-perde', 'ultimas-vagas'
  ],
  humor: [
    'pra-rir', 'na-zueira', 'no-meme', 'muito-bom',
    'da-risada', 'ver-isso', 'sensacional', 'top-demais'
  ],
  geral: [
    'de-boa', 'comigo', 'de-novo', 'ja', 'tambem', 'demais',
    'conferir', 'dar-uma-olhada', 'ver', 'conhecer',
    'descobrir', 'saber-mais', 'entender', 'aprender',
    'participar', 'se-juntar', 'fazer-parte', 'curtir',
    'aproveitar', 'explorar', 'navegar', 'acessar'
  ],
};

// Remove acentos e caracteres especiais
function removeAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Converte para slug válido
function slugify(text: string): string {
  return removeAccents(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove caracteres especiais
    .replace(/[\s_-]+/g, '-') // Substitui espaços e underscores por hífen
    .replace(/^-+|-+$/g, ''); // Remove hífens do início e fim
}

// Extrai palavras-chave relevantes do texto
function extractKeywords(text: string, maxWords: number = 3): string[] {
  // Stop words em português que devemos ignorar
  const stopWords = new Set([
    'o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das',
    'em', 'no', 'na', 'nos', 'nas', 'para', 'com', 'por', 'que', 'e',
    'ou', 'se', 'mais', 'muito', 'como', 'este', 'esse', 'aquele',
  ]);

  const words = text
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 3 && !stopWords.has(word))
    .slice(0, maxWords);

  return words;
}

// Detecta o tipo de conteúdo pela URL
function detectContentType(url: string): keyof typeof contextPatterns | null {
  const urlLower = url.toLowerCase();
  
  if (urlLower.includes('youtube.com') || urlLower.includes('youtu.be')) {
    return 'youtube';
  }
  if (urlLower.includes('instagram.com')) {
    return 'instagram';
  }
  if (urlLower.includes('facebook.com')) {
    return 'facebook';
  }
  if (urlLower.includes('twitter.com') || urlLower.includes('x.com')) {
    return 'twitter';
  }
  if (urlLower.includes('evento') || urlLower.includes('festa')) {
    return 'eventos';
  }
  if (urlLower.includes('promo') || urlLower.includes('desconto') || urlLower.includes('oferta')) {
    return 'promocoes';
  }
  
  return null;
}

// Busca o título e descrição da página
async function fetchPageMetadata(url: string): Promise<{ title?: string; description?: string }> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BrotaBot/1.0)',
      },
      signal: AbortSignal.timeout(5000), // Timeout de 5s
    });

    if (!response.ok) {
      return {};
    }

    const html = await response.text();
    const $ = load(html);

    const title = 
      $('meta[property="og:title"]').attr('content') ||
      $('meta[name="twitter:title"]').attr('content') ||
      $('title').text() ||
      '';

    const description =
      $('meta[property="og:description"]').attr('content') ||
      $('meta[name="description"]').attr('content') ||
      '';

    return { title, description };
  } catch (error) {
    console.error('Error fetching page metadata:', error);
    return {};
  }
}

// Gera slug inteligente que completa "brota lá..."
export async function generateSmartSlug(destinationUrl: string): Promise<string> {
  try {
    // 1. Detecta o tipo de conteúdo
    const contentType = detectContentType(destinationUrl);
    
    // 2. Busca metadados da página
    const { title, description } = await fetchPageMetadata(destinationUrl);
    
    // 3. Extrai palavras-chave do título ou descrição
    let keywords: string[] = [];
    if (title) {
      keywords = extractKeywords(title, 3);
    } else if (description) {
      keywords = extractKeywords(description, 3);
    }
    
    // 4. Monta o slug base que completa "brota lá..."
    let slugBase = '';
    
    if (keywords.length > 0) {
      // Usa as palavras-chave encontradas + contexto
      const keywordSlug = keywords.join('-');
      
      // Se temos tipo de conteúdo, adiciona um contexto antes das keywords
      if (contentType && contextPatterns[contentType]) {
        const patterns = contextPatterns[contentType];
        const context = patterns[Math.floor(Math.random() * patterns.length)];
        slugBase = `${context}-${keywordSlug}`;
      } else {
        // Adiciona um contexto geral
        const patterns = contextPatterns.geral;
        const context = patterns[Math.floor(Math.random() * patterns.length)];
        slugBase = `${context}-${keywordSlug}`;
      }
    } else if (contentType && contextPatterns[contentType]) {
      // Usa um padrão aleatório baseado no tipo
      const patterns = contextPatterns[contentType];
      slugBase = patterns[Math.floor(Math.random() * patterns.length)];
    } else {
      // Fallback: usa padrão genérico
      const patterns = contextPatterns.geral;
      slugBase = patterns[Math.floor(Math.random() * patterns.length)];
    }
    
    // 5. Limita tamanho (máximo 40 caracteres antes do hash)
    slugBase = slugBase.substring(0, 40);
    
    // 6. Adiciona hash único de 4 caracteres
    const uniqueHash = nanoid();
    const finalSlug = `${slugify(slugBase)}-${uniqueHash}`;
    
    return finalSlug;
  } catch (error) {
    console.error('Error generating smart slug:', error);
    // Fallback: gera slug totalmente aleatório
    return `brota-${nanoid(8)}`;
  }
}

// Valida se um slug customizado é permitido
export function validateCustomSlug(slug: string): { valid: boolean; error?: string } {
  // Remove espaços e converte para lowercase
  const cleanSlug = slug.trim().toLowerCase();
  
  // Verifica tamanho mínimo
  if (cleanSlug.length < 3) {
    return { valid: false, error: 'O slug deve ter no mínimo 3 caracteres' };
  }
  
  // Verifica tamanho máximo
  if (cleanSlug.length > 50) {
    return { valid: false, error: 'O slug deve ter no máximo 50 caracteres' };
  }
  
  // Verifica se contém apenas caracteres válidos
  if (!/^[a-z0-9-]+$/.test(cleanSlug)) {
    return { valid: false, error: 'Use apenas letras, números e hífens' };
  }
  
  // Verifica se não começa ou termina com hífen
  if (cleanSlug.startsWith('-') || cleanSlug.endsWith('-')) {
    return { valid: false, error: 'O slug não pode começar ou terminar com hífen' };
  }
  
  // Verifica palavras reservadas
  const reserved = ['api', 'admin', 'auth', 'dashboard', 'login', 'signup', 'logout', 'settings'];
  if (reserved.includes(cleanSlug)) {
    return { valid: false, error: 'Este slug está reservado pelo sistema' };
  }
  
  return { valid: true };
}

// Gera sugestões alternativas se o slug já existe
export function generateAlternatives(baseSlug: string, count: number = 3): string[] {
  const alternatives: string[] = [];
  
  for (let i = 0; i < count; i++) {
    const hash = nanoid();
    alternatives.push(`${baseSlug}-${hash}`);
  }
  
  return alternatives;
}
