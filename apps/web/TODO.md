# 📋 Brota.la - TODO & Roadmap Completo

Planejamento detalhado de desenvolvimento do MVP até features avançadas.

---

## 🎯 Visão Geral do Projeto

**Brota.la** é um encurtador de URLs inteligente focado no público jovem brasileiro, com:
- 🌱 Slugs em português que completam "Brota lá..."
- 💰 Sistema de gamificação com BrotaCoins (sem mensalidade!)
- 📊 Analytics poderoso e gratuito
- 🎨 Interface moderna e descolada

**Diferencial:** Não geramos códigos aleatórios como `bit.ly/x4k9z`, mas URLs naturais como `brota.la/na-festa-da-carol`!

---

## ✅ Sprint 1: Fundação (CONCLUÍDO)

### Entregas Realizadas
- [x] Estrutura Next.js 14 + TypeScript
- [x] Schema Prisma com 15 models
- [x] Autenticação com NextAuth (Google OAuth)
- [x] Sistema de slugs inteligentes
- [x] Criação de URLs (anônimas e autenticadas)
- [x] Redirecionamento com tracking
- [x] Dashboard básico com cards modernos
- [x] Nuvem de tags interativa
- [x] Sistema de BrotaCoins (backend)
- [x] Analytics tracking (device, browser, geo, referer)

### Arquivos Core Implementados
- ✅ `lib/slug-generator.ts` - Geração inteligente de slugs
- ✅ `lib/analytics.ts` - Tracking de cliques
- ✅ `lib/coins.ts` - Sistema de BrotaCoins
- ✅ `lib/prisma.ts` - Cliente do banco
- ✅ `lib/auth.ts` - Configuração NextAuth

---

## 🔥 Sprint 2: Gerenciamento de Links (PRÓXIMO)

**Objetivo:** Permitir que usuários gerenciem seus links de forma completa.

**Estimativa:** 8-11 horas  
**Prioridade:** 🔴 Alta

### 1. Excluir Link ❌

**Objetivo:** Permitir que usuários excluam links criados.

**Implementação:**
- [ ] Criar API endpoint `DELETE /api/urls/[id]/route.ts`
  - Verificar ownership (usuário é dono do link)
  - Soft delete: marcar `isActive = false`
  - Atualizar `updatedAt`
  - Retornar confirmação
  - Considerar: manter analytics históricos?
- [ ] Adicionar botão "Excluir" no `UrlCard`
  - Ícone de lixeira
  - Modal de confirmação: "Tem certeza? Esta ação não pode ser desfeita."
  - Loading state durante exclusão
  - Remover card da lista sem reload (otimistic update)
  - Toast de sucesso: "Link excluído com sucesso!"
- [ ] Adicionar opção "Excluir" no menu contextual da tag cloud
- [ ] Links excluídos devem redirecionar para página 404 customizada
  - Mensagem: "Este link foi removido pelo criador"
  - Sugestão: "Crie seu próprio link grátis!"

**Arquivos a criar:**
- `app/api/urls/[id]/route.ts` (DELETE method)

**Arquivos a modificar:**
- `components/url-card.tsx`
- `components/tag-cloud.tsx`
- `app/[slug]/page.tsx` (handle inactive links)

**Estimativa:** 2-3 horas

---

### 2. Alterar Destino 🔄

**Objetivo:** Permitir que usuários alterem a URL de destino de um link existente.

**Implementação:**
- [ ] Criar API endpoint `PATCH /api/urls/[id]/route.ts`
  - Verificar ownership
  - Validar nova URL de destino (formato, acessibilidade)
  - Atualizar `Destination.targetUrl`
  - Buscar novos metadados (title, description, ogImage)
  - Atualizar `Url.title`, `Url.description`, `Url.ogImage`
  - Considerar: criar tabela `DestinationHistory` para auditoria?
- [ ] Criar componente `EditUrlModal`
  - Input para nova URL
  - Validação em tempo real
  - Preview da nova URL (fetch metadata)
  - Botão "Salvar" e "Cancelar"
  - Loading states
- [ ] Adicionar botão "Editar" no `UrlCard`
  - Ícone de lápis
  - Abre modal
  - Toast de sucesso após edição
- [ ] Adicionar opção "Alterar" no menu contextual da tag cloud
- [ ] Considerar: notificar usuário sobre mudança via email?

**Arquivos a criar:**
- `app/api/urls/[id]/route.ts` (PATCH method)
- `components/edit-url-modal.tsx`

**Arquivos a modificar:**
- `components/url-card.tsx`
- `components/tag-cloud.tsx`

**Estimativa:** 3-4 horas

---

### 3. Menu Contextual na Nuvem de Tags 📋

**Objetivo:** Adicionar menu dropdown em cada tag com ações rápidas.

**Implementação:**
- [ ] Criar componente `TagContextMenu`
  - Dropdown que abre ao clicar na tag
  - Opções:
    - 📋 Copiar Link (já existe, manter)
    - 🌐 Visitar (abre em nova aba)
    - ✏️ Alterar Destino (abre modal)
    - ❌ Remover (com confirmação)
  - Fechar ao clicar fora (useOnClickOutside hook)
  - Ícones para cada ação
  - Keyboard navigation (acessibilidade)
- [ ] Integrar menu no `TagCloud`
  - Click na tag abre menu (não copia mais)
  - Hover mostra indicador de menu (⋮)
  - Posicionamento inteligente (não sair da tela)
- [ ] Estilizar menu com Tailwind
  - Sombra e borda arredondada
  - Hover states em cada item
  - Animação de entrada (fade + slide)
  - Dividers entre grupos de ações
- [ ] Responsivo: adaptar para mobile (bottom sheet?)

**Arquivos a criar:**
- `components/tag-context-menu.tsx`
- `hooks/use-on-click-outside.ts`

**Arquivos a modificar:**
- `components/tag-cloud.tsx`

**Estimativa:** 3-4 horas

---

### 4. Melhorias de UX

- [ ] Loading states em todas as ações
- [ ] Toast notifications para feedback
  - Biblioteca: `react-hot-toast`
  - Posição: top-right
  - Tipos: success, error, info
- [ ] Skeleton loaders no dashboard
- [ ] Animações suaves com `framer-motion`
- [ ] Error boundaries para capturar erros

**Bibliotecas a instalar:**
```bash
npm install react-hot-toast framer-motion
```

**Estimativa:** 2 horas

---

## 📊 Sprint 3: Analytics & Estatísticas

**Objetivo:** Dashboard completo de analytics para cada link.

**Estimativa:** 12-18 horas  
**Prioridade:** 🔴 Alta

### 5. Melhorar Coleta de Analytics 📈

**Objetivo:** Enriquecer dados coletados e otimizar performance.

**Implementação:**

#### 5.1. Enriquecer Geolocalização
- [ ] Substituir `geoip-lite` por API mais precisa
  - Opções: MaxMind GeoIP2, IPStack, IP2Location
  - Armazenar: país, estado, cidade, timezone, lat/lng
- [ ] Adicionar campos no model `Click`:
  - `country: String?`
  - `region: String?`
  - `city: String?`
  - `timezone: String?`
  - `latitude: Float?`
  - `longitude: Float?`

#### 5.2. Detectar Bots e Crawlers
- [ ] Criar função `isBot(userAgent: string): boolean`
  - Lista de bots conhecidos: Googlebot, Bingbot, etc.
  - Regex patterns para detecção
- [ ] Adicionar campo `isBot: Boolean` no model `Click`
- [ ] Filtrar bots das estatísticas por padrão
- [ ] Opção de incluir bots nas visualizações

#### 5.3. Rastrear UTM Parameters
- [ ] Extrair UTM params da URL de origem
  - utm_source, utm_medium, utm_campaign, utm_term, utm_content
- [ ] Adicionar campos no model `Click`:
  - `utmSource: String?`
  - `utmMedium: String?`
  - `utmCampaign: String?`
  - `utmTerm: String?`
  - `utmContent: String?`
- [ ] Indexar campos UTM para queries rápidas

#### 5.4. Otimizar Performance
- [ ] Analytics não devem bloquear redirect
  - Usar `Promise.all()` ou background job
  - Redirect imediato, tracking assíncrono
- [ ] Considerar queue para alto volume
  - BullMQ ou Redis Queue
  - Processar clicks em batch

**Arquivos a modificar:**
- `prisma/schema.prisma` (adicionar campos)
- `lib/analytics.ts` (enriquecer tracking)
- `app/[slug]/page.tsx` (otimizar redirect)

**Estimativa:** 4-6 horas

---

### 6. Dashboard de Visualização de Estatísticas 📊

**Objetivo:** Página completa de analytics para cada link.

**Rota:** `/dashboard/[slug]/analytics`

**Implementação:**

#### 6.1. Estrutura da Página
- [ ] Criar `app/dashboard/[slug]/analytics/page.tsx`
- [ ] Layout com sidebar (navegação entre seções)
- [ ] Header com informações do link
  - Slug, destino, data de criação
  - Botões: Copiar, Visitar, Editar, Voltar
- [ ] Filtros globais:
  - Período: 7 dias, 30 dias, 90 dias, todo período, customizado
  - Incluir/excluir bots
  - Exportar dados

#### 6.2. Métricas Gerais (Cards)
- [ ] Card: Total de Cliques
  - Número grande e destaque
  - Comparação com período anterior (+12% ↑)
- [ ] Card: Cliques Únicos
  - Por session ID
  - Percentual do total
- [ ] Card: Taxa de Conversão (se aplicável)
  - Requer setup de conversão
- [ ] Card: Último Acesso
  - Timestamp relativo ("há 2 horas")

#### 6.3. Gráfico de Linha: Cliques ao Longo do Tempo
- [ ] Usar biblioteca `recharts`
- [ ] Eixo X: tempo (hora, dia, semana, mês)
- [ ] Eixo Y: número de cliques
- [ ] Tooltip interativo
- [ ] Zoom e pan
- [ ] Comparação com período anterior (linha tracejada)
- [ ] Granularidade automática baseada no período selecionado

#### 6.4. Origem do Tráfego (Referers)
- [ ] Gráfico de pizza: Top 10 referers
  - Categoria "Direto" (sem referer)
  - Categoria "Outros" (agregado)
  - Cores distintas
  - Percentuais
- [ ] Tabela detalhada de referers
  - Colunas: Referer, Cliques, %
  - Ordenação por cliques
  - Paginação (10 por página)
  - Busca/filtro

#### 6.5. Dispositivos & Navegadores
- [ ] Gráfico de barras horizontais: Dispositivos
  - Desktop, Mobile, Tablet
  - Percentuais e números absolutos
- [ ] Gráfico de barras: Navegadores
  - Chrome, Safari, Firefox, Edge, Outros
  - Versões? (considerar)
- [ ] Gráfico de barras: Sistemas Operacionais
  - Windows, macOS, iOS, Android, Linux
- [ ] Grid responsivo (3 colunas em desktop, 1 em mobile)

#### 6.6. Geolocalização
- [ ] Mapa interativo com pins
  - Biblioteca: `react-leaflet` ou `mapbox-gl`
  - Heatmap de densidade de cliques
  - Zoom e pan
  - Tooltip ao hover (cidade, cliques)
- [ ] Tabela: Top 10 Países
  - Bandeira, nome, cliques, %
- [ ] Tabela: Top 10 Cidades
  - Nome, país, cliques, %
- [ ] Filtro: clicar no mapa filtra outras visualizações

#### 6.7. Parâmetros UTM
- [ ] Tabela: Campanhas (utm_campaign)
  - Nome, cliques, conversões (se aplicável)
- [ ] Tabela: Fontes (utm_source)
  - Ex: google, facebook, email
- [ ] Tabela: Mídias (utm_medium)
  - Ex: cpc, organic, social
- [ ] Filtros combinados
  - Selecionar campanha + fonte + mídia
  - Atualiza todas as visualizações

#### 6.8. Exportação de Dados
- [ ] Botão "Exportar CSV"
  - Todos os cliques com todos os campos
  - Filtros aplicados
  - Download automático
  - Biblioteca: `papaparse`
- [ ] Botão "Exportar PDF"
  - Relatório formatado com:
    - Logo e branding
    - Métricas principais
    - Gráficos (screenshots ou SVG)
    - Tabelas resumidas
  - Biblioteca: `jspdf` + `html2canvas`
- [ ] Botão "Compartilhar Relatório"
  - Gerar link público temporário (24h)
  - Útil para mostrar para clientes

**Bibliotecas a instalar:**
```bash
npm install recharts
npm install react-leaflet leaflet
npm install papaparse
npm install jspdf html2canvas
npm install @types/leaflet -D
```

**Arquivos a criar:**
- `app/dashboard/[slug]/analytics/page.tsx`
- `components/analytics/metrics-cards.tsx`
- `components/analytics/clicks-chart.tsx`
- `components/analytics/referers-chart.tsx`
- `components/analytics/devices-chart.tsx`
- `components/analytics/geo-map.tsx`
- `components/analytics/utm-tables.tsx`
- `components/analytics/export-buttons.tsx`

**Estimativa:** 8-12 horas

---

## 💰 Sprint 4: Sistema de BrotaCoins

**Objetivo:** Implementar economia virtual completa.

**Estimativa:** 10-14 horas  
**Prioridade:** 🟡 Média

### 7. Loja de BrotaCoins 🛒

**Objetivo:** Permitir compra de BrotaCoins com dinheiro real.

**Implementação:**
- [ ] Criar página `/dashboard/coins/buy`
- [ ] Pacotes de coins:
  - Starter: R$ 4,90 → 50 coins
  - Popular: R$ 9,90 → 120 coins (20% bônus)
  - Premium: R$ 24,90 → 350 coins (40% bônus)
  - Mega: R$ 49,90 → 800 coins (60% bônus)
- [ ] Integração com gateway de pagamento
  - Opção 1: Stripe (internacional)
  - Opção 2: Mercado Pago (Brasil)
  - Opção 3: PagSeguro (Brasil)
- [ ] Criar model `CoinPurchase`:
  - userId, amount, coins, status, paymentId, createdAt
- [ ] Webhook para confirmar pagamento
- [ ] Adicionar coins ao saldo após confirmação
- [ ] Enviar email de confirmação

**Arquivos a criar:**
- `app/dashboard/coins/buy/page.tsx`
- `app/api/coins/purchase/route.ts`
- `app/api/webhooks/payment/route.ts`
- `lib/payment.ts`

**Estimativa:** 6-8 horas

---

### 8. Marketplace de Features 🎁

**Objetivo:** Permitir gastar BrotaCoins em features premium.

**Features disponíveis:**

#### 8.1. Remover Anúncios
- [ ] Custo: 10 coins por link
- [ ] Atualizar `Url.hasAds = false`
- [ ] Validar saldo antes de gastar
- [ ] Registrar transação em `CoinTransaction`

#### 8.2. URL Permanente
- [ ] Custo: 20 coins
- [ ] Remover data de expiração (`Url.expiresAt = null`)
- [ ] Badge "Permanente" no dashboard

#### 8.3. QR Code Customizado
- [ ] Custo: 15 coins
- [ ] Permitir customizar:
  - Cores (foreground, background)
  - Logo no centro
  - Estilo (quadrado, arredondado, dots)
- [ ] Gerar QR com biblioteca `qrcode`
- [ ] Salvar em `Url.qrCodeCustom = true`

#### 8.4. Analytics Avançado
- [ ] Custo: 30 coins (vitalício para o link)
- [ ] Desbloquear:
  - Heatmaps de cliques
  - Funil de conversão
  - Comparação A/B
  - Alertas de anomalias

**Implementação:**
- [ ] Criar página `/dashboard/coins/marketplace`
- [ ] Cards para cada feature com:
  - Descrição
  - Custo em coins
  - Preview/demo
  - Botão "Comprar"
- [ ] Modal de confirmação antes de gastar
- [ ] Validar saldo e aplicar feature
- [ ] Feedback visual de sucesso

**Arquivos a criar:**
- `app/dashboard/coins/marketplace/page.tsx`
- `app/api/coins/spend/route.ts`
- `components/coin-marketplace-card.tsx`

**Estimativa:** 4-6 horas

---

## 🎨 Sprint 5: QR Codes & Melhorias de UX

**Objetivo:** Gerar QR Codes e polir a experiência do usuário.

**Estimativa:** 8-12 horas  
**Prioridade:** 🟡 Média

### 9. Geração de QR Codes 📱

**Objetivo:** Gerar QR Code para cada link automaticamente.

**Implementação:**
- [ ] Instalar biblioteca: `npm install qrcode`
- [ ] Gerar QR Code ao criar URL
  - Usar `qrcode.toDataURL()` ou `qrcode.toBuffer()`
  - Salvar em storage (S3, Cloudinary, ou local)
  - Armazenar URL em `Url.qrCodeUrl`
- [ ] Adicionar botão "Ver QR Code" no `UrlCard`
  - Modal com QR Code grande
  - Botão "Download PNG"
  - Botão "Download SVG"
  - Botão "Imprimir"
- [ ] Página dedicada: `/dashboard/[slug]/qr`
  - QR Code centralizado
  - Opções de customização (se premium):
    - Tamanho (small, medium, large)
    - Cores (foreground, background)
    - Logo no centro
    - Estilo (square, rounded, dots)
  - Preview em tempo real
  - Download em múltiplos formatos

**Arquivos a criar:**
- `lib/qr-generator.ts`
- `app/dashboard/[slug]/qr/page.tsx`
- `components/qr-code-modal.tsx`
- `components/qr-code-customizer.tsx`

**Estimativa:** 4-6 horas

---

### 10. Melhorias de UX/UI 🎨

**Objetivo:** Polir a interface e melhorar a experiência.

**Implementação:**

#### 10.1. Loading States & Feedback
- [ ] Skeleton loaders em todas as páginas
  - Dashboard (cards, lista de URLs)
  - Analytics (gráficos, tabelas)
- [ ] Loading spinners em botões de ação
- [ ] Progress bars para uploads/downloads
- [ ] Toast notifications já implementadas (react-hot-toast)

#### 10.2. Animações Suaves
- [ ] Instalar: `npm install framer-motion`
- [ ] Animar entrada de cards (fade + slide up)
- [ ] Animar transições de página
- [ ] Animar hover states
- [ ] Animar modals (scale + fade)
- [ ] Animar números (count up effect)

#### 10.3. Dark Mode 🌙
- [ ] Adicionar toggle no header
- [ ] Usar `next-themes` para gerenciar tema
- [ ] Definir cores dark no Tailwind config
- [ ] Persistir preferência no localStorage
- [ ] Respeitar preferência do sistema

#### 10.4. Acessibilidade ♿
- [ ] ARIA labels em todos os botões
- [ ] Keyboard navigation (Tab, Enter, Esc)
- [ ] Focus visible em elementos interativos
- [ ] Alt text em todas as imagens
- [ ] Contraste adequado (WCAG AA)
- [ ] Screen reader friendly

#### 10.5. Responsividade
- [ ] Testar em mobile (iOS, Android)
- [ ] Testar em tablet
- [ ] Ajustar breakpoints do Tailwind
- [ ] Menu mobile (hamburger)
- [ ] Bottom sheets para modals em mobile

**Bibliotecas a instalar:**
```bash
npm install framer-motion
npm install next-themes
```

**Estimativa:** 4-6 horas

---

## 🚀 Sprint 6: Features Avançadas & Polish

**Objetivo:** Implementar features premium e preparar para lançamento.

**Estimativa:** 12-16 horas  
**Prioridade:** 🟢 Baixa (pós-MVP)

### 11. A/B Testing Avançado 🧪

**Objetivo:** Sistema completo de testes A/B com múltiplos destinos.

**Implementação:**
- [ ] Já temos model `Destination` com `weight`
- [ ] Criar interface para gerenciar destinos
  - Adicionar múltiplos destinos
  - Definir pesos (%)
  - Ativar/desativar destinos
  - Definir período de teste
- [ ] Lógica de seleção ponderada
  - Algoritmo de weighted random
  - Persistir escolha por session (consistência)
- [ ] Dashboard de resultados
  - Cliques por variante
  - Taxa de conversão por variante
  - Intervalo de confiança estatística
  - Declarar vencedor (manual ou automático)
- [ ] Notificações
  - Alertar quando teste atinge significância
  - Sugerir vencedor

**Arquivos a criar:**
- `app/dashboard/[slug]/ab-test/page.tsx`
- `components/ab-test-manager.tsx`
- `components/ab-test-results.tsx`
- `lib/ab-test.ts`

**Estimativa:** 6-8 horas

---

### 12. Links Temporários ⏰

**Objetivo:** Criar links que expiram após condições específicas.

**Implementação:**
- [ ] Já temos `Url.expiresAt` (data)
- [ ] Adicionar campo `Url.maxClicks: Int?`
  - Link expira após N cliques
- [ ] Adicionar campo `Url.expirationAction: String?`
  - "redirect" → redireciona para URL alternativa
  - "message" → mostra mensagem customizada
  - "404" → página 404 padrão
- [ ] Interface para configurar expiração
  - Checkbox "Link temporário"
  - Opções:
    - Expira em: data/hora
    - Expira após: N cliques
    - Ação ao expirar
- [ ] Notificações
  - Email quando link está próximo de expirar
  - Email quando link expirou
- [ ] Badge "Temporário" no dashboard
  - Mostrar tempo restante ou cliques restantes

**Arquivos a modificar:**
- `prisma/schema.prisma`
- `app/api/urls/create/route.ts`
- `app/[slug]/page.tsx` (handle expiration)
- `components/url-card.tsx` (show expiration)

**Estimativa:** 3-4 horas

---

### 13. Domínio Customizado 🌐

**Objetivo:** Permitir uso de domínio próprio (ex: `link.minhaempresa.com`).

**Implementação:**
- [ ] Criar model `CustomDomain`:
  - userId, domain, verified, createdAt
- [ ] Página de configuração: `/dashboard/domains`
  - Input para adicionar domínio
  - Instruções de configuração DNS:
    - CNAME apontando para brota.la
    - TXT record para verificação
  - Botão "Verificar DNS"
  - Lista de domínios configurados
- [ ] Verificação de DNS
  - Usar biblioteca `dns` do Node.js
  - Verificar CNAME e TXT records
  - Marcar como `verified = true`
- [ ] SSL automático
  - Usar Let's Encrypt via Vercel/Cloudflare
  - Ou integrar com Caddy/Traefik
- [ ] Middleware para detectar domínio customizado
  - Extrair slug da URL
  - Buscar URL associada ao domínio
  - Redirecionar normalmente
- [ ] Custo: 100 coins ou R$ 9,90/mês

**Arquivos a criar:**
- `app/dashboard/domains/page.tsx`
- `app/api/domains/add/route.ts`
- `app/api/domains/verify/route.ts`
- `lib/dns-verification.ts`
- `middleware.ts` (modificar)

**Estimativa:** 6-8 horas

---

### 14. API Pública REST 🔌

**Objetivo:** Permitir integração programática com o Brota.la.

**Implementação:**
- [ ] Criar sistema de API Keys
  - Model `ApiKey`: userId, key, name, createdAt, lastUsedAt
  - Gerar keys com `crypto.randomBytes(32)`
  - Página: `/dashboard/api-keys`
- [ ] Endpoints REST:
  - `POST /api/v1/urls` - Criar URL
  - `GET /api/v1/urls` - Listar URLs
  - `GET /api/v1/urls/:id` - Detalhes de URL
  - `PATCH /api/v1/urls/:id` - Atualizar URL
  - `DELETE /api/v1/urls/:id` - Excluir URL
  - `GET /api/v1/urls/:id/stats` - Estatísticas
- [ ] Autenticação via API Key
  - Header: `Authorization: Bearer <api_key>`
  - Middleware para validar key
- [ ] Rate limiting
  - 100 requests/hora (free)
  - 1000 requests/hora (premium)
  - Usar `@upstash/ratelimit` ou Redis
- [ ] Documentação OpenAPI/Swagger
  - Gerar automaticamente com `swagger-jsdoc`
  - Página: `/docs/api`
  - Exemplos de código (cURL, JS, Python)
- [ ] SDKs (opcional):
  - JavaScript/TypeScript
  - Python
  - PHP

**Bibliotecas a instalar:**
```bash
npm install @upstash/ratelimit
npm install swagger-jsdoc swagger-ui-react
```

**Arquivos a criar:**
- `app/api/v1/urls/route.ts`
- `app/api/v1/urls/[id]/route.ts`
- `app/api/v1/urls/[id]/stats/route.ts`
- `app/dashboard/api-keys/page.tsx`
- `app/docs/api/page.tsx`
- `lib/api-auth.ts`
- `lib/rate-limit.ts`

**Estimativa:** 8-10 horas

---

## 🤖 Sprint 7: IA & Automação (FUTURO)

**Objetivo:** Usar LLM para gerar slugs mais naturais e inteligentes.

**Estimativa:** 6-10 horas  
**Prioridade:** 🔵 Futuro (pós-lançamento)

### 15. Geração de Slugs com LLM 🧠

**Problema Atual:**
- Slugs são gerados com padrões estáticos (contextPatterns)
- Nem sempre são naturais: "na-festa-carol" vs "na-festa-da-carol"
- Limitado a padrões pré-definidos

**Solução com LLM:**
- Usar modelo de linguagem para gerar slugs contextuais e naturais
- Analisar conteúdo da página de destino
- Gerar slug que completa "Brota lá..." de forma fluida

**Implementação:**

#### 15.1. Escolher Provedor de LLM
- [ ] Opção 1: OpenAI GPT-4o-mini (rápido e barato)
- [ ] Opção 2: Anthropic Claude 3 Haiku (alternativa)
- [ ] Opção 3: Groq (ultra-rápido, gratuito)
- [ ] Opção 4: Modelo local (Llama 3.2 via Ollama)

**Recomendação:** Groq (Llama 3.1 70B) - rápido, gratuito, bom para português

#### 15.2. Criar Função de Geração com LLM
- [ ] Criar `lib/slug-generator-ai.ts`
- [ ] Função `generateSlugWithAI(url: string, metadata: PageMetadata): Promise<string>`
- [ ] Prompt engineering:
  ```
  Você é um gerador de URLs curtas em português brasileiro para jovens.
  
  Tarefa: Criar um slug que complete a frase "Brota lá..." de forma natural e descolada.
  
  Contexto:
  - URL de destino: {url}
  - Título da página: {title}
  - Descrição: {description}
  
  Regras:
  1. Deve completar "Brota lá..." naturalmente (ex: "na festa da carol", "ver esse video")
  2. Máximo 50 caracteres
  3. Apenas letras minúsculas, números e hífens
  4. Sem acentos
  5. Linguagem informal e jovem
  6. Preservar conectores (da, do, na, no, de)
  
  Exemplos bons:
  - "na-festa-da-carol"
  - "pra-ver-esse-video"
  - "no-insta-da-maria"
  - "conferir-essa-promo"
  
  Exemplos ruins:
  - "na-festa-carol" (falta "da")
  - "video-legal" (não completa "Brota lá...")
  - "x7k9z" (código aleatório)
  
  Gere APENAS o slug, sem explicações.
  ```

#### 15.3. Implementar com Fallback
- [ ] Tentar gerar com LLM primeiro
- [ ] Se falhar ou demorar >2s, usar gerador estático
- [ ] Cache de slugs gerados (evitar chamadas repetidas)
- [ ] Validar output do LLM (regex, tamanho, etc)
- [ ] Adicionar variação se slug já existe

#### 15.4. Configuração e Custos
- [ ] Variável de ambiente: `AI_PROVIDER` (openai, groq, local)
- [ ] Variável de ambiente: `AI_API_KEY`
- [ ] Monitorar custos (se usar OpenAI)
- [ ] Rate limiting (evitar abuso)
- [ ] Feature flag: `ENABLE_AI_SLUGS` (ativar gradualmente)

#### 15.5. Comparação e Melhoria
- [ ] A/B test: slugs AI vs estáticos
- [ ] Métricas:
  - Taxa de cliques (CTR)
  - Compartilhamentos
  - Feedback dos usuários
- [ ] Coletar slugs gerados para fine-tuning
- [ ] Melhorar prompt baseado em feedback

**Bibliotecas a instalar:**
```bash
# Para OpenAI
npm install openai

# Para Groq
npm install groq-sdk

# Para Anthropic
npm install @anthropic-ai/sdk

# Para modelo local (Ollama)
npm install ollama
```

**Arquivos a criar:**
- `lib/slug-generator-ai.ts`
- `lib/ai-providers/openai.ts`
- `lib/ai-providers/groq.ts`
- `lib/ai-providers/anthropic.ts`
- `lib/ai-providers/ollama.ts`

**Arquivos a modificar:**
- `app/api/urls/create/route.ts` (usar AI generator)
- `lib/slug-generator.ts` (manter como fallback)

**Estimativa:** 6-10 horas

**Custos estimados:**
- OpenAI GPT-4o-mini: ~$0.0001 por slug (R$ 0,0005)
- Groq: Gratuito (tier gratuito generoso)
- Modelo local: Gratuito (requer GPU)

**Benefícios:**
- ✅ Slugs muito mais naturais e contextuais
- ✅ Adaptação automática a novos contextos
- ✅ Menos manutenção (não precisa atualizar padrões)
- ✅ Melhor experiência do usuário
- ✅ Diferencial competitivo único

---

## 🔧 Sprint 8: Performance & Infraestrutura

**Objetivo:** Otimizar performance e preparar para escala.

**Estimativa:** 10-14 horas  
**Prioridade:** 🟢 Baixa (pós-lançamento)

### 16. Otimizações de Performance ⚡

#### 16.1. Otimizar Queries do Prisma
- [ ] Adicionar `select` em todas as queries (buscar apenas campos necessários)
- [ ] Evitar `include` desnecessários
- [ ] Usar `findUnique` ao invés de `findFirst` quando possível
- [ ] Implementar paginação em listas longas
- [ ] Usar `cursor-based pagination` para performance

#### 16.2. Adicionar Índices no Banco
- [ ] Índice em `Url.slug` (já existe como unique)
- [ ] Índice em `Url.userId` (para queries de dashboard)
- [ ] Índice composto em `Click(urlId, createdAt)` (para analytics)
- [ ] Índice em `Click.sessionId` (para unique visitors)
- [ ] Índice em UTM fields (se adicionados)

#### 16.3. Implementar Cache com Redis
- [ ] Instalar: `npm install ioredis`
- [ ] Cache de links populares (top 100)
  - TTL: 5 minutos
  - Atualizar em background
- [ ] Cache de analytics agregados
  - TTL: 1 hora
  - Invalidar ao novo click
- [ ] Cache de metadados de páginas
  - TTL: 24 horas
  - Evitar refetch constante

#### 16.4. CDN para Assets Estáticos
- [ ] Configurar Vercel Edge Network (automático)
- [ ] Ou usar Cloudflare CDN
- [ ] Otimizar imagens com Next.js Image
- [ ] Lazy loading de componentes pesados
- [ ] Code splitting agressivo

**Estimativa:** 6-8 horas

---

### 17. Testes Automatizados 🧪

#### 17.1. Testes Unitários (Jest)
- [ ] Instalar: `npm install -D jest @testing-library/react @testing-library/jest-dom`
- [ ] Testar funções puras:
  - `slug-generator.ts`
  - `analytics.ts`
  - `coins.ts`
- [ ] Testar componentes:
  - `UrlCard`
  - `TagCloud`
  - `CopyUrlButton`
- [ ] Coverage mínimo: 70%

#### 17.2. Testes de Integração (API)
- [ ] Testar endpoints:
  - `POST /api/urls/create`
  - `GET /api/urls/list`
  - `DELETE /api/urls/[id]`
  - `PATCH /api/urls/[id]`
- [ ] Usar banco de teste (SQLite ou Postgres test)
- [ ] Mockar serviços externos (LLM, payment)

#### 17.3. Testes E2E (Playwright)
- [ ] Instalar: `npm install -D @playwright/test`
- [ ] Testar fluxos principais:
  - Login com Google
  - Criar URL
  - Acessar URL encurtada (redirect)
  - Ver dashboard
  - Ver analytics
  - Excluir URL
- [ ] Rodar em CI/CD

**Estimativa:** 6-8 horas

---

### 18. Monitoramento & Observabilidade 📡

#### 18.1. Error Tracking (Sentry)
- [ ] Instalar: `npm install @sentry/nextjs`
- [ ] Configurar Sentry
- [ ] Capturar erros frontend e backend
- [ ] Source maps para debugging
- [ ] Alertas no Slack/email

#### 18.2. Performance Monitoring
- [ ] Vercel Analytics (já incluso)
- [ ] Web Vitals tracking
- [ ] API response times
- [ ] Database query times

#### 18.3. Logs Estruturados
- [ ] Usar `pino` ou `winston`
- [ ] Formato JSON
- [ ] Níveis: debug, info, warn, error
- [ ] Enviar para serviço (Datadog, Logtail)

#### 18.4. Alertas
- [ ] Alerta se error rate > 5%
- [ ] Alerta se response time > 2s
- [ ] Alerta se database down
- [ ] Alerta se pagamento falha

**Estimativa:** 4-6 horas

---

## 📝 Backlog de Melhorias Futuras

### Features Adicionais
- [ ] Integração com Zapier/Make
- [ ] Webhooks para eventos (click, expiration)
- [ ] Página pública de perfil (ex: `brota.la/@username`)
- [ ] Link in bio (agregador de links estilo Linktree)
- [ ] Branded links (ex: `brota.la/marca/produto`)
- [ ] Proteção por senha em links
- [ ] Geolocalização targeting (redirecionar baseado em país)
- [ ] Device targeting (redirecionar baseado em device)
- [ ] Retargeting pixel (integração com Facebook/Google Ads)
- [ ] Programa de afiliados
- [ ] White-label (revender Brota.la)

### Melhorias de UX
- [ ] Tour guiado para novos usuários
- [ ] Tooltips interativos
- [ ] Atalhos de teclado (keyboard shortcuts)
- [ ] Modo compacto no dashboard
- [ ] Arrastar e soltar para reordenar links
- [ ] Pastas/categorias para organizar links
- [ ] Tags customizadas
- [ ] Busca avançada no dashboard
- [ ] Filtros múltiplos (data, cliques, status)

### Gamificação Avançada
- [ ] Sistema de níveis (Bronze, Prata, Ouro)
- [ ] Conquistas (achievements)
- [ ] Leaderboard público
- [ ] Desafios semanais
- [ ] Recompensas por streak (dias consecutivos)
- [ ] Referral program (ganhe coins indicando amigos)

---

## 🎯 Priorização Final

### 🔴 Prioridade Crítica (MVP)
1. ✅ Sprint 1: Fundação (CONCLUÍDO)
2. 🔥 Sprint 2: Gerenciamento de Links
3. 📊 Sprint 3: Analytics & Estatísticas

**Tempo total:** ~20-30 horas  
**Meta:** Lançar MVP funcional

### 🟡 Prioridade Alta (Pós-MVP)
4. 💰 Sprint 4: Sistema de BrotaCoins
5. 🎨 Sprint 5: QR Codes & Melhorias de UX

**Tempo total:** ~18-26 horas  
**Meta:** Monetização e polish

### 🟢 Prioridade Média (Crescimento)
6. 🚀 Sprint 6: Features Avançadas
7. 🤖 Sprint 7: IA & Automação
8. 🔧 Sprint 8: Performance & Infraestrutura

**Tempo total:** ~28-40 horas  
**Meta:** Escala e diferenciação

### 🔵 Prioridade Baixa (Futuro)
- Backlog de melhorias futuras
- Features experimentais
- Expansão internacional

---

## 📊 Métricas de Sucesso

### Sprint 2
- [ ] 100% dos usuários conseguem excluir links
- [ ] 100% dos usuários conseguem alterar destinos
- [ ] Menu contextual tem >50% de uso
- [ ] <2s para executar ações

### Sprint 3
- [ ] Analytics coletando 100% dos cliques
- [ ] Dashboard de stats carrega em <2s
- [ ] 80% dos usuários visualizam stats de pelo menos 1 link
- [ ] Taxa de exportação de dados >10%

### Sprint 4
- [ ] 10% dos usuários compram coins no primeiro mês
- [ ] Ticket médio: R$ 15
- [ ] 30% dos usuários gastam coins em features

### Sprint 5
- [ ] 70% dos links têm QR Code gerado
- [ ] 20% dos usuários baixam QR Codes
- [ ] NPS (Net Promoter Score) >50

### Sprint 6
- [ ] 5% dos usuários usam A/B testing
- [ ] 2% dos usuários configuram domínio customizado
- [ ] API tem 100+ requisições/dia

### Sprint 7
- [ ] Slugs com IA têm 20% mais cliques que estáticos
- [ ] 90% dos slugs gerados são aprovados (não editados)
- [ ] Custo de IA <R$ 0,01 por slug

### Sprint 8
- [ ] P95 response time <500ms
- [ ] Error rate <0.1%
- [ ] Uptime >99.9%
- [ ] Test coverage >70%

---

## 🤝 Como Contribuir

### Workflow de Desenvolvimento
1. Escolher feature do TODO
2. Criar branch: `feature/nome-da-feature`
3. Implementar seguindo checklist
4. Escrever testes
5. Testar localmente
6. Abrir PR com:
   - Descrição detalhada
   - Screenshots/GIFs
   - Referência ao TODO
   - Checklist de implementação
7. Code review
8. Merge para `main`
9. Atualizar TODO (marcar como concluído)

### Padrões de Código
- TypeScript strict mode
- ESLint + Prettier
- Conventional Commits
- Componentes pequenos e reutilizáveis
- Comentários em português
- Testes para lógica crítica

---

## 📚 Recursos Úteis

### Documentação
- [Next.js 14 Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Recharts Docs](https://recharts.org)

### Inspiração
- [Bitly](https://bitly.com) - Líder de mercado
- [Short.io](https://short.io) - Features avançadas
- [Rebrandly](https://rebrandly.com) - Branded links
- [Dub.co](https://dub.co) - Open source, moderno

---

**Última atualização:** 06/11/2024  
**Próxima revisão:** Após Sprint 2  
**Versão:** 2.0 (Completo com IA)
