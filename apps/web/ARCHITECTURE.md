# 🏗️ Arquitetura e Próximos Passos - Brota.la

## 📐 Decisões de Arquitetura

### Por que Next.js?
- **SSR/SSG**: Melhor SEO para páginas públicas
- **API Routes**: Backend e frontend no mesmo projeto
- **Edge Functions**: Redirecionamentos ultra-rápidos
- **Vercel Deploy**: Deploy simplificado e escalável

### Por que PostgreSQL?
- **Relacional**: Relacionamentos complexos (URLs, Users, Clicks)
- **JSONB**: Suporta dados flexíveis (filtros, UTM params)
- **Performance**: Índices eficientes para analytics
- **TimescaleDB**: Extensão futura para time-series (analytics)

### Por que Prisma?
- **Type-safety**: TypeScript end-to-end
- **Migrations**: Controle de versão do schema
- **Developer Experience**: Query builder intuitivo
- **Prisma Studio**: Interface visual para o banco

## 🎯 Fluxo de Redirecionamento

```
1. Usuário acessa brota.la/slug
   ↓
2. Next.js busca no Redis cache (se disponível)
   ↓
3. Se não em cache, busca no PostgreSQL
   ↓
4. Valida:
   - URL está ativa?
   - Está expirada?
   - Tem filtros? (geo, device, schedule)
   ↓
5. Determina destino:
   - Se A/B test: seleciona variante baseado em peso
   - Se filtros: aplica regras
   - Mantém sessão (mesmo user = mesmo destino)
   ↓
6. Deve mostrar Ad?
   - Calcula probabilidade (75% anônimo, 40% logado)
   - Se sim: mostra página intermediária (2s)
   ↓
7. Registra Click (async):
   - Salva analytics no PostgreSQL
   - Atualiza cache de stats
   ↓
8. Redireciona para destino final
```

## 📊 Otimizações de Performance

### Cache Strategy

```typescript
// Redis Cache Layers
{
  "url:slug": {
    ttl: 3600, // 1 hora
    data: { id, destinations, filters, adProbability }
  },
  "url:stats:daily": {
    ttl: 300, // 5 minutos
    data: { clicks, unique, countries, devices }
  },
  "session:ab:sessionId": {
    ttl: 86400, // 24 horas
    data: { destinationId } // Mantém consistência A/B
  }
}
```

### Database Indexes

```sql
-- Já configurados no Prisma schema
CREATE INDEX idx_url_slug ON "Url"(slug);
CREATE INDEX idx_click_url_date ON "Click"(urlId, clickedAt);
CREATE INDEX idx_click_session ON "Click"(sessionId);
CREATE INDEX idx_url_expires ON "Url"(expiresAt) WHERE expiresAt IS NOT NULL;
```

### Edge Caching (Vercel/Cloudflare)

```typescript
// app/[slug]/route.ts
export const runtime = 'edge'; // Executa na edge
export const revalidate = 60; // Revalida cache a cada 60s
```

## 🔄 Próximos Arquivos a Criar

### 1. Configuração do Prisma Client

**Arquivo**: `src/lib/prisma.ts`

```typescript
import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

### 2. Configuração do NextAuth

**Arquivo**: `src/lib/auth.ts`

- Configurar Google Provider
- Configurar Apple Provider
- Configurar Facebook Provider (Instagram)
- Callbacks para atualizar streak diário
- Award coins no signup

### 3. API Routes Essenciais

#### `app/api/urls/create/route.ts`
- Valida URL de destino
- Gera slug (smart ou custom)
- Verifica limite de 3 URLs (free users)
- Salva no banco
- Retorna URL curta

#### `app/api/urls/[id]/stats/route.ts`
- Busca clicks agregados
- Calcula métricas
- Retorna JSON para dashboard

#### `app/api/coins/earn/route.ts`
- Valida ação (login, create URL, share)
- Adiciona coins ao usuário
- Registra transação
- Retorna novo saldo

#### `app/api/coins/spend/route.ts`
- Valida coins suficientes
- Aplica feature (remover ads, etc)
- Deduz coins
- Registra transação

### 4. Página de Redirecionamento

**Arquivo**: `app/[slug]/page.tsx`

```typescript
// Fluxo:
// 1. Busca URL por slug
// 2. Valida ativa e não expirada
// 3. Aplica filtros
// 4. Determina destino (A/B)
// 5. Decide se mostra Ad
// 6. Registra click (async)
// 7. Redireciona
```

### 5. Dashboard do Usuário

**Arquivo**: `app/dashboard/page.tsx`

Componentes:
- Lista de URLs ativas
- Estatísticas gerais
- Saldo de BrotaCoins
- Progresso de streak

### 6. Componentes UI Base

Usando shadcn/ui:

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add chart
```

### 7. Seed do Banco

**Arquivo**: `prisma/seed.ts`

- Criar pacotes de BrotaCoins
- Criar lista de domínios bloqueados
- Criar usuário admin (opcional)

## 🧪 Testing Strategy

### Unit Tests
```typescript
// lib/slug-generator.test.ts
describe('generateSmartSlug', () => {
  it('should generate slug for YouTube URL');
  it('should handle special characters');
  it('should add unique hash');
});
```

### Integration Tests
```typescript
// api/urls/create.test.ts
describe('POST /api/urls/create', () => {
  it('should create URL for anonymous user');
  it('should enforce 3 URL limit for free users');
  it('should reject invalid destination URLs');
});
```

### E2E Tests (Playwright)
```typescript
test('should redirect correctly', async ({ page }) => {
  await page.goto('/test-slug');
  await expect(page).toHaveURL('https://destination.com');
});
```

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Configurar env vars no dashboard
# - DATABASE_URL
# - NEXTAUTH_SECRET
# - GOOGLE_CLIENT_ID, etc
```

### Banco de Dados

Opções:
1. **Vercel Postgres**: Integrado, fácil setup
2. **Supabase**: Free tier generoso, interface visual
3. **Railway**: PostgreSQL + Redis em um lugar
4. **Neon**: Serverless Postgres

### Redis

Opções:
1. **Upstash**: Free tier 10k requests/day
2. **Vercel KV**: Integrado com Vercel
3. **Redis Cloud**: Free tier 30MB

## 📈 Monitoramento

### Métricas Importantes

```typescript
// Dashboard interno para admins
{
  "urls_created_today": 150,
  "total_clicks_today": 3420,
  "active_users": 89,
  "coins_spent_today": 450,
  "revenue_today": 124.50,
  "top_urls": [...],
  "error_rate": "0.2%",
  "avg_response_time": "45ms"
}
```

### Alertas

- Taxa de erro > 1%
- Response time > 500ms
- Spike de URLs criadas (possível spam)
- URLs reportadas > 10/dia

## 🔒 Segurança Checklist

- [ ] Rate limiting em todas as APIs
- [ ] CORS configurado corretamente
- [ ] CSP headers
- [ ] Sanitização de inputs
- [ ] Validação de URLs (blacklist maliciosas)
- [ ] Hashing de IPs
- [ ] Sessões seguras (httpOnly cookies)
- [ ] HTTPS obrigatório em produção
- [ ] Logs sem dados sensíveis

## 📚 Documentação da API (Futuro)

```yaml
openapi: 3.0.0
info:
  title: Brota.la API
  version: 1.0.0
paths:
  /api/urls:
    post:
      summary: Cria uma URL curta
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                destinationUrl:
                  type: string
                customSlug:
                  type: string (opcional)
  /api/urls/{id}/stats:
    get:
      summary: Retorna estatísticas de uma URL
```

## 🎨 Design System

### Cores

```css
:root {
  /* Brand */
  --brota-green: #10b981;
  --brota-dark: #047857;
  
  /* Coins */
  --coin-gold: #f59e0b;
  
  /* Status */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
}
```

### Tipografia

- **Headings**: Inter Bold
- **Body**: Inter Regular
- **Mono**: JetBrains Mono (code, slugs)

## 💡 Ideias Futuras

1. **Chrome Extension**: Encurtar URL com 1 clique
2. **Webhook**: Notificar quando URL atingir X cliques
3. **Integrações**: Zapier, Make, n8n
4. **White Label**: Empresas usarem com domínio próprio
5. **Link-in-bio**: Página agregadora de links (tipo Linktree)
6. **UTM Builder**: Ferramenta visual para criar UTMs
7. **Bulk Import**: Importar centenas de URLs via CSV

---

**Próximo passo**: Implementar autenticação com NextAuth! 🚀
