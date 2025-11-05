# 📋 Plano de Desenvolvimento - Brota.la

## 🎯 MVP - Visão Geral

**Objetivo**: Lançar versão funcional com core features em 4-6 semanas.

**Escopo do MVP**:
- ✅ Criação de URLs (anônimo + autenticado)
- ✅ Redirecionamento funcional
- ✅ Analytics básico
- ✅ Sistema de BrotaCoins
- ✅ Autenticação social (Google + Apple)
- ✅ Dashboard simples
- ✅ QR Code básico

**Fora do MVP** (Fase 2):
- Testes A/B complexos
- Filtros geográficos/device
- Ads intermediários
- Sistema de pagamento
- Analytics avançados (gráficos complexos)

---

## 📅 Sprint 1 (Semana 1) - Foundation

### Objetivos
- Setup completo do ambiente
- Banco de dados rodando
- Autenticação funcionando

### Tasks

#### 1.1 Setup Inicial
- [x] Criar projeto Next.js
- [x] Configurar TypeScript
- [x] Setup Tailwind + shadcn/ui
- [x] Estrutura de pastas
- [ ] Criar repositório Git
- [ ] Setup ESLint + Prettier

#### 1.2 Banco de Dados
- [x] Criar schema Prisma completo
- [ ] Configurar PostgreSQL (local ou Supabase)
- [ ] Rodar migrations: `npx prisma db push`
- [ ] Criar seed inicial: `npx prisma db seed`
- [ ] Testar conexão

#### 1.3 Autenticação
- [ ] Instalar NextAuth.js v5
- [ ] Configurar Google Provider
- [ ] Configurar Apple Provider
- [ ] Criar páginas de login/signup
- [ ] Implementar proteção de rotas
- [ ] Award 100 coins no primeiro login

#### 1.4 UI Base
- [ ] Instalar componentes shadcn: button, card, input, dialog
- [ ] Criar layout principal
- [ ] Criar navbar com logo
- [ ] Footer simples
- [ ] Página 404 customizada

**Entregável**: Sistema de auth funcionando + UI base.

---

## 📅 Sprint 2 (Semana 2) - Core URLs

### Objetivos
- Criação de URLs funcionando
- Slugs inteligentes gerando
- Redirecionamento básico

### Tasks

#### 2.1 Criação de URLs
- [ ] API Route: `POST /api/urls/create`
- [ ] Validação de URL destino
- [ ] Geração de slug inteligente (implementar função já criada)
- [ ] Validação de slug customizado (usuários logados)
- [ ] Verificar limite de 3 URLs (free users)
- [ ] Salvar no banco com data de expiração

#### 2.2 Homepage
- [ ] Design da homepage
- [ ] Formulário de criação (URL input + botão)
- [ ] Preview do slug gerado
- [ ] Copiar para clipboard
- [ ] Modal de sucesso com stats iniciais

#### 2.3 Redirecionamento
- [ ] Route: `app/[slug]/page.tsx`
- [ ] Buscar URL por slug
- [ ] Validar: ativa? expirada?
- [ ] Redirecionar para destino
- [ ] Página de erro (URL não encontrada)

#### 2.4 Analytics Básico
- [ ] Implementar tracking de clicks (função já criada)
- [ ] Salvar click no banco (async)
- [ ] Capturar: device, browser, country, referer
- [ ] Session tracking para unique visitors

**Entregável**: CRUD completo de URLs + redirecionamento funcionando.

---

## 📅 Sprint 3 (Semana 3) - Dashboard

### Objetivos
- Dashboard do usuário
- Listagem de URLs
- Stats básicas

### Tasks

#### 3.1 Dashboard Layout
- [ ] Criar `app/dashboard/page.tsx`
- [ ] Sidebar com navegação
- [ ] Header com saldo de BrotaCoins
- [ ] Cards de overview (total clicks, URLs ativas)

#### 3.2 Lista de URLs
- [ ] Componente `UrlCard`
- [ ] Mostrar: slug, destino, cliques, data criação
- [ ] Status: ativa, expirando, expirada
- [ ] Ações: copiar, editar, deletar
- [ ] Paginação (10 por página)

#### 3.3 Stats de URL Individual
- [ ] Modal ou página dedicada
- [ ] Total de cliques
- [ ] Cliques únicos vs recorrentes
- [ ] Top 5 países
- [ ] Top 3 devices
- [ ] Gráfico simples (últimos 7 dias)

#### 3.4 BrotaCoins Dashboard
- [ ] Widget de saldo atual
- [ ] Streak atual (dias consecutivos)
- [ ] Histórico de transações (últimas 10)
- [ ] Botão "Comprar Coins" (UI apenas, sem pagamento)

**Entregável**: Dashboard funcional com todas as URLs e stats básicas.

---

## 📅 Sprint 4 (Semana 4) - BrotaCoins & Features

### Objetivos
- Sistema de coins funcionando
- Features pagas implementadas
- QR Code

### Tasks

#### 4.1 Sistema de Coins (Earn)
- [ ] API: `POST /api/coins/earn`
- [ ] Implementar awards:
  - Login diário (+5 coins)
  - Criar URL (+2 coins)
  - Compartilhar (+10 coins)
- [ ] Calcular streak
- [ ] Atualizar saldo do usuário
- [ ] Registrar transação

#### 4.2 Sistema de Coins (Spend)
- [ ] API: `POST /api/coins/spend`
- [ ] Implementar features:
  - Remover ads (50 coins)
  - URL permanente (200 coins)
  - Estender 6 meses (30 coins)
- [ ] Validar coins suficientes
- [ ] Aplicar feature na URL
- [ ] Deduzir coins e registrar

#### 4.3 QR Code
- [ ] API: `GET /api/urls/[id]/qrcode`
- [ ] Gerar QR Code básico (PNG 300x300)
- [ ] Salvar URL do QR na URL
- [ ] Botão download no dashboard
- [ ] Preview do QR Code

#### 4.4 Milestones
- [ ] Criar milestones ao criar URL
- [ ] Verificar achievement quando URL atinge cliques
- [ ] Award coins automaticamente
- [ ] Notificação no dashboard

**Entregável**: Sistema de gamificação completo + QR Codes.

---

## 📅 Sprint 5 (Semana 5) - Polish & Testing

### Objetivos
- Refinamento da UX
- Testes
- Performance

### Tasks

#### 5.1 UX Improvements
- [ ] Animações e transições
- [ ] Loading states em todas as ações
- [ ] Toast notifications
- [ ] Empty states (sem URLs criadas)
- [ ] Onboarding para novo usuário
- [ ] Tooltips explicativos

#### 5.2 Performance
- [ ] Implementar Redis cache (opcional)
- [ ] Cache de slugs mais acessados
- [ ] Lazy loading de componentes
- [ ] Otimizar queries do Prisma
- [ ] Configurar ISR para páginas estáticas

#### 5.3 Testing
- [ ] Testes unitários: slug-generator
- [ ] Testes unitários: coins system
- [ ] Testes de integração: API routes
- [ ] Testes E2E: fluxo completo de criação
- [ ] Testes E2E: redirecionamento

#### 5.4 Security
- [ ] Rate limiting (10 URLs/hora por IP anônimo)
- [ ] Validação de todas as inputs
- [ ] Blacklist de domínios maliciosos
- [ ] CSP headers
- [ ] CORS configurado

**Entregável**: Aplicação polida e testada.

---

## 📅 Sprint 6 (Semana 6) - Deploy & Launch

### Objetivos
- Deploy em produção
- Domínio configurado
- Monitoramento

### Tasks

#### 6.1 Infraestrutura
- [ ] Configurar Vercel
- [ ] Setup PostgreSQL produção (Supabase/Neon)
- [ ] Setup Redis produção (Upstash)
- [ ] Configurar variáveis de ambiente
- [ ] SSL certificate

#### 6.2 Domínio
- [ ] Registrar domínio brota.la
- [ ] Configurar DNS
- [ ] Verificar SSL/HTTPS
- [ ] Testar redirecionamentos

#### 6.3 Monitoramento
- [ ] Setup Sentry (error tracking)
- [ ] Analytics interno (dashboard admin)
- [ ] Logs estruturados
- [ ] Alertas críticos

#### 6.4 Documentação
- [ ] Atualizar README
- [ ] Guia de uso para usuários
- [ ] Termos de uso
- [ ] Política de privacidade

#### 6.5 Marketing
- [ ] Landing page otimizada
- [ ] Open Graph images
- [ ] Meta tags SEO
- [ ] Post no Product Hunt (opcional)

**Entregável**: Aplicação em produção, live em brota.la! 🚀

---

## 🔄 Post-MVP (Fase 2)

### Sprint 7-8: Advanced Features
- [ ] Testes A/B com distribuição
- [ ] Filtros geográficos
- [ ] Filtros de device
- [ ] Agendamento de URLs
- [ ] Analytics avançados (gráficos interativos)

### Sprint 9: Monetização
- [ ] Integrar Stripe/PagSeguro
- [ ] Fluxo de compra de coins
- [ ] Sistema de ads intermediários
- [ ] Programmatic ads (AdSense)

### Sprint 10: Growth
- [ ] Sistema de referral completo
- [ ] URLs trending (homepage)
- [ ] Perfis públicos de usuários
- [ ] API pública (autenticada)
- [ ] Chrome extension

---

## 📊 Métricas de Sucesso (3 primeiros meses)

### Usuários
- [ ] 1.000 usuários registrados
- [ ] 500 usuários ativos mensais
- [ ] 5.000 URLs criadas

### Engagement
- [ ] Média de 3 URLs por usuário ativo
- [ ] Streak médio de 7 dias
- [ ] 30% de usuários compraram coins

### Revenue
- [ ] R$ 2.000 em vendas de coins
- [ ] R$ 500 em ads

### Performance
- [ ] 99.9% uptime
- [ ] <100ms tempo de redirecionamento
- [ ] <2% taxa de erro

---

## 🛠️ Stack de Ferramentas

### Desenvolvimento
- **IDE**: VS Code
- **Terminal**: iTerm2 + Oh My Zsh
- **Git**: GitHub
- **Database GUI**: Prisma Studio

### Design
- **Mockups**: Figma
- **Icons**: Lucide React
- **Colors**: Coolors.co

### Deployment
- **Hosting**: Vercel
- **Database**: Supabase
- **Cache**: Upstash Redis
- **Domain**: Registro.br

### Monitoring
- **Errors**: Sentry
- **Analytics**: Vercel Analytics
- **Logs**: Vercel Logs

### Payment (Fase 2)
- **Gateway**: Stripe
- **Alternative**: PagSeguro (Brasil)

---

## 👥 Time Necessário

### Solo Developer
- **MVP**: 4-6 semanas full-time
- **Fase 2**: +3-4 semanas

### Small Team (2-3 pessoas)
- **MVP**: 2-3 semanas
- **Fase 2**: +2 semanas

### Recomendação de Divisão
- **Backend/Infra**: Schema, APIs, Auth, Analytics
- **Frontend**: UI, Dashboard, Components
- **Design**: Mockups, Branding, Marketing

---

## 📝 Notas Finais

### Prioridades para MVP
1. **Funcionalidade Core**: Encurtar URL deve funcionar 100%
2. **Performance**: Redirecionamento < 100ms
3. **UX**: Interface intuitiva, sem bugs críticos
4. **Segurança**: Rate limiting + validações básicas

### Pode Esperar para Fase 2
- Testes A/B complexos
- Filtros avançados
- Gráficos super detalhados
- Marketplace de ads
- API pública

### Dicas de Desenvolvimento
1. **Commit frequente**: Feature branches + PR
2. **Deploy cedo**: Vercel preview desde sprint 2
3. **User feedback**: Beta testers desde sprint 4
4. **Iterate fast**: MVP não precisa ser perfeito
5. **Monitor tudo**: Desde o primeiro deploy

---

**Let's build! 🚀🌱**

Começar pelo Sprint 1, Task 1.1? Ou alguma dúvida sobre o plano?
