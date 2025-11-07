import { load } from 'cheerio';
import { prisma } from './prisma';

// Padrões que completam "Brota lá..." de forma natural
// Todos devem fazer sentido quando lidos como "Brota lá [padrão]"
const contextPatterns = {
  youtube: [
    'pra-ver', 'pra-assistir', 'nesse-video', 'nesse-canal',
    'pra-ouvir', 'nessa-musica', 'conferir-isso'
  ],
  instagram: [
    'no-insta', 'nesse-post', 'nessas-fotos', 'nesse-perfil',
    'nos-stories', 'no-reels', 'ver-isso'
  ],
  facebook: ['no-face', 'nesse-post', 'nesse-grupo', 'nessa-pagina'],
  twitter: ['no-twitter', 'nesse-tweet', 'no-x', 'ver-esse-post'],
  eventos: [
    'na-festa', 'no-role', 'nesse-encontro', 'nesse-evento',
    'comigo', 'junto', 'se-inscrever', 'participar'
  ],
  promocoes: [
    'na-promo', 'nesse-desconto', 'nessa-oferta',
    'pegar-essa', 'aproveitar', 'garantir', 'comprar'
  ],
  urgencia: [
    'agora', 'rapidao', 'corre', 'so-hoje',
    'antes-que-acabe', 'nao-perde'
  ],
  humor: [
    'pra-rir', 'na-zueira', 'nesse-meme',
    'dar-risada', 'ver-isso'
  ],
  geral: [
    'conferir', 'ver', 'conhecer', 'descobrir',
    'saber-mais', 'entender', 'aprender',
    'participar', 'curtir', 'aproveitar', 'explorar'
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

// Extrai palavras-chave relevantes do texto preservando conectores
function extractKeywords(text: string, maxWords: number = 3): string[] {
  // Stop words que devemos ignorar (mas preservamos conectores importantes)
  const stopWords: Set<string> = new Set([
    // 'o', 'a', 'os', 'as', 'um', 'uma',
    // 'em', 'para', 'com', 'por', 'que', 'e',
    // 'ou', 'se', 'mais', 'muito', 'como', 'este', 'esse', 'aquele',
    // 'ser', 'estar', 'ter', 'fazer', 'ir', 'ver', 'dar',
  ]);
  
  // Conectores importantes que devemos preservar
  const connectors = new Set(['de', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'para', 'em']);

  const words = text
    .toLowerCase()
    .split(/\s+/)
    .map((word, index, array) => {
      // Se é um conector e tem palavra depois, mantém junto
      if (connectors.has(word) && index < array.length - 1) {
        const nextWord = array[index + 1];
        if (!stopWords.has(nextWord) && nextWord.length > 2) {
          return `${word}-${nextWord}`;
        }
      }
      return word;
    })
    .filter(word => {
      // Remove stop words, mas mantém conectores compostos (ex: "da-carol")
      if (word.includes('-')) return true;
      return word.length > 3 && !stopWords.has(word) && !connectors.has(word);
    })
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

// Verifica se slug já existe e está ativo
async function isSlugAvailable(slug: string): Promise<boolean> {
  const existing = await prisma.url.findUnique({
    where: { slug },
    select: { id: true, isActive: true },
  });
  
  return !existing || !existing.isActive;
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
      keywords = extractKeywords(title, 2);
    } else if (description) {
      keywords = extractKeywords(description, 2);
    }
    
    // 4. Monta o slug base que completa "Brota lá..."
    let slugBase = '';
    
    // Escolhe um contexto apropriado
    let context = '';
    if (contentType && contextPatterns[contentType]) {
      const patterns = contextPatterns[contentType];
      context = patterns[Math.floor(Math.random() * patterns.length)];
    } else {
      const patterns = contextPatterns.geral;
      context = patterns[Math.floor(Math.random() * patterns.length)];
    }
    
    // Combina contexto com keywords (se houver)
    if (keywords.length > 0) {
      // Se já temos conectores nas keywords, usa direto
      const keywordSlug = keywords.join('-');
      
      // Verifica se o contexto já é uma frase completa ou precisa de keywords
      // Contextos como "conferir", "ver", "conhecer" precisam de objeto
      const needsObject = ['conferir', 'ver', 'conhecer', 'descobrir', 'curtir', 'aproveitar', 'explorar', 'saber-mais', 'entender', 'aprender'];
      
      if (needsObject.includes(context)) {
        slugBase = `${context}-${keywordSlug}`;
      } else {
        // Contextos como "na-festa", "no-insta" já são frases, keywords são complemento
        slugBase = `${context}-${keywordSlug}`;
      }
    } else {
      slugBase = context;
    }
    
    // 5. Limita tamanho (máximo 50 caracteres)
    slugBase = slugBase.substring(0, 50);
    
    // 6. Converte para slug válido
    let finalSlug = slugify(slugBase);
    
    // 7. Verifica unicidade e modifica se necessário
    let attempt = 0;
    let candidateSlug = finalSlug;
    
    while (!(await isSlugAvailable(candidateSlug)) && attempt < 10) {
      attempt++;
      
      // Estratégias para tornar único:
      if (attempt === 1) {
        // Tenta adicionar número
        candidateSlug = `${finalSlug}-${attempt}`;
      } else if (attempt === 2) {
        // Tenta adicionar "tambem"
        candidateSlug = `${finalSlug}-tambem`;
      } else if (attempt === 3) {
        // Tenta adicionar "de-novo"
        candidateSlug = `${finalSlug}-de-novo`;
      } else {
        // Adiciona número crescente
        candidateSlug = `${finalSlug}-${attempt}`;
      }
    }
    
    return candidateSlug;
  } catch (error) {
    console.error('Error generating smart slug:', error);
    // Fallback: usa padrão genérico
    const patterns = contextPatterns.geral;
    const context = patterns[Math.floor(Math.random() * patterns.length)];
    return slugify(context);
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
export async function generateAlternatives(baseSlug: string, count: number = 3): Promise<string[]> {
  const alternatives: string[] = [];
  
  for (let i = 1; i <= count; i++) {
    const candidate = `${baseSlug}-${i}`;
    if (await isSlugAvailable(candidate)) {
      alternatives.push(candidate);
    }
  }
  
  // Se não conseguiu gerar alternativas suficientes, adiciona variações
  if (alternatives.length < count) {
    alternatives.push(`${baseSlug}-tambem`);
    alternatives.push(`${baseSlug}-de-novo`);
    alternatives.push(`${baseSlug}-ja`);
  }
  
  return alternatives.slice(0, count);
}
