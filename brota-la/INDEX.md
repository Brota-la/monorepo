# 📚 Brota.la - Índice da Documentação

Bem-vindo ao projeto Brota.la! Este é seu guia para navegar na documentação.

---

## 🚀 Começando Rápido

### 1. **[QUICKSTART.md](QUICKSTART.md)**
**Leia PRIMEIRO!** Setup completo em 15 minutos.
- Passo a passo de instalação
- Configuração do banco de dados
- Setup de autenticação
- Troubleshooting comum

**Quando usar**: Antes de começar qualquer desenvolvimento.

---

## 📖 Documentação Principal

### 2. **[README.md](README.md)**
Visão geral do projeto.
- O que é o Brota.la
- Funcionalidades principais
- Tech stack
- Estrutura do projeto
- Como contribuir

**Quando usar**: Para entender o conceito geral do produto.

---

### 3. **[EXECUTIVE_SUMMARY.md](EXECUTIVE_SUMMARY.md)**
Resumo executivo completo.
- Diferenciais competitivos
- Modelo de negócio
- Projeções financeiras
- Decisões de arquitetura
- KPIs para acompanhar

**Quando usar**: 
- Para apresentar o projeto para investidores
- Para entender a visão de negócio
- Quando precisar de números e projeções

---

### 4. **[ARCHITECTURE.md](ARCHITECTURE.md)**
Decisões técnicas e arquitetura.
- Por que Next.js, PostgreSQL, Prisma?
- Fluxo de redirecionamento
- Otimizações de performance
- Estratégia de cache
- Testing strategy
- Deploy e monitoramento

**Quando usar**: 
- Antes de tomar decisões técnicas
- Para entender o fluxo de dados
- Quando tiver dúvidas sobre infraestrutura

---

### 5. **[DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md)**
Roadmap detalhado por sprints.
- Sprint 1-6 (MVP completo)
- Tasks detalhadas por semana
- Entregáveis de cada sprint
- Fase 2 (features avançadas)
- Métricas de sucesso

**Quando usar**: 
- Para planejar seu desenvolvimento
- Para saber o que fazer a seguir
- Para estimar prazos

---

## 📁 Arquivos de Configuração

### Package Files
- **[package.json](package.json)** - Dependências e scripts do projeto
- **[tsconfig.json](tsconfig.json)** - Configuração do TypeScript
- **[tailwind.config.ts](tailwind.config.ts)** - Configuração do Tailwind
- **[next.config.js](next.config.js)** - Configuração do Next.js

### Database
- **[prisma/schema.prisma](prisma/schema.prisma)** - Schema completo do banco (15 models)

### Environment
- **[.env.example](.env.example)** - Template de variáveis de ambiente
- **.env** - Suas variáveis (criar com `cp .env.example .env`)

---

## 💻 Core Libraries

Localizadas em `src/lib/`:

### **[slug-generator.ts](src/lib/slug-generator.ts)**
Geração inteligente de slugs em português.

**Funções principais**:
- `generateSmartSlug(url)` - Gera slug baseado em conteúdo
- `validateCustomSlug(slug)` - Valida slug customizado
- `generateAlternatives(slug)` - Gera sugestões alternativas

**Quando usar**: 
- Ao implementar criação de URLs
- Para validar slugs customizados

---

### **[analytics.ts](src/lib/analytics.ts)**
Sistema completo de tracking e analytics.

**Funções principais**:
- `prepareClickData(...)` - Prepara dados do clique
- `parseUserAgent(ua)` - Extrai device/browser/OS
- `getGeoLocation(ip)` - Geolocalização por IP
- `extractUtmParams(url)` - Extrai UTM parameters
- `shouldShowAd(probability)` - Decide se mostra ad

**Quando usar**: 
- Ao implementar redirecionamento
- Para registrar cliques
- Para calcular estatísticas

---

### **[coins.ts](src/lib/coins.ts)**
Sistema de BrotaCoins e gamificação.

**Constantes**:
- `COIN_COSTS` - Preços de features
- `COIN_EARNINGS` - Valores de recompensas
- `COIN_PACKAGES` - Pacotes de venda

**Funções principais**:
- `hasEnoughCoins(balance, cost)` - Verifica saldo
- `getStreakBonus(streak)` - Calcula bonus de streak
- `getNextMilestone(clicks)` - Próximo marco
- `formatCoins(amount)` - Formata número de coins

**Quando usar**: 
- Ao implementar features pagas
- Para calcular recompensas
- Para validar compras

---

## 🛠️ Scripts Úteis

### **[setup.sh](setup.sh)**
Script de setup automatizado.

**Como usar**:
```bash
chmod +x setup.sh
./setup.sh
```

**O que faz**:
- Verifica Node.js 18+
- Instala dependências
- Cria .env com secrets gerados
- Aplica schema do Prisma
- Resumo de próximos passos

---

## 📂 Estrutura de Pastas

```
brota-la/
├── 📚 Documentação
│   ├── README.md              # Visão geral
│   ├── QUICKSTART.md          # Setup rápido ⭐
│   ├── EXECUTIVE_SUMMARY.md   # Resumo executivo
│   ├── ARCHITECTURE.md        # Arquitetura técnica
│   ├── DEVELOPMENT_PLAN.md    # Roadmap
│   └── INDEX.md               # Este arquivo
│
├── ⚙️ Configuração
│   ├── package.json           # Dependências
│   ├── tsconfig.json          # TypeScript
│   ├── tailwind.config.ts     # Tailwind
│   ├── next.config.js         # Next.js
│   └── .env.example           # Template env
│
├── 🗄️ Database
│   └── prisma/
│       └── schema.prisma      # Schema completo
│
├── 💻 Core Libraries
│   └── src/lib/
│       ├── slug-generator.ts  # Slugs inteligentes
│       ├── analytics.ts       # Tracking
│       └── coins.ts           # BrotaCoins
│
└── 🛠️ Scripts
    └── setup.sh               # Setup automatizado
```

---

## 🎯 Fluxo de Leitura Recomendado

### Para Desenvolvedores

**Dia 1 - Entendimento**:
1. ✅ README.md (15 min)
2. ✅ EXECUTIVE_SUMMARY.md (20 min)
3. ✅ QUICKSTART.md - Fazer setup (30 min)

**Dia 2 - Arquitetura**:
4. ✅ ARCHITECTURE.md (30 min)
5. ✅ prisma/schema.prisma (20 min)
6. ✅ Core libraries (src/lib/*) (30 min)

**Dia 3+ - Desenvolvimento**:
7. ✅ DEVELOPMENT_PLAN.md
8. ✅ Começar Sprint 1!

### Para Product Owners / Gestores

1. ✅ EXECUTIVE_SUMMARY.md
2. ✅ README.md
3. ✅ DEVELOPMENT_PLAN.md (foco nas métricas)

### Para Investidores

1. ✅ EXECUTIVE_SUMMARY.md (seção de modelo de negócio)
2. ✅ DEVELOPMENT_PLAN.md (seção de métricas)

---

## 🔗 Links Úteis

### Tecnologias
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth Docs](https://next-auth.js.org)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

### Hospedagem
- [Vercel](https://vercel.com)
- [Supabase](https://supabase.com)
- [Upstash Redis](https://upstash.com)

### OAuth Setup
- [Google Cloud Console](https://console.cloud.google.com)
- [Apple Developer](https://developer.apple.com)
- [Facebook Developers](https://developers.facebook.com)

---

## 📞 Precisa de Ajuda?

### Problemas com Setup
👉 Veja **QUICKSTART.md** seção "Troubleshooting"

### Dúvidas de Arquitetura
👉 Veja **ARCHITECTURE.md**

### Não sabe por onde começar
👉 Rode `./setup.sh` e depois siga **DEVELOPMENT_PLAN.md**

### Bug ou erro
👉 Verifique:
1. `.env` está configurado?
2. Banco de dados está rodando?
3. `npm install` foi executado?
4. `npx prisma db push` foi executado?

---

## ✅ Checklist Inicial

Antes de começar a codar:

- [ ] Li o README.md
- [ ] Li o QUICKSTART.md
- [ ] Rodei `./setup.sh` ou fiz setup manual
- [ ] Banco de dados está configurado
- [ ] `.env` está preenchido
- [ ] `npm run dev` está funcionando
- [ ] Li as core libraries (src/lib/*)
- [ ] Entendi o schema do Prisma
- [ ] Escolhi qual sprint começar

---

## 🌱 Bora Brotar!

Agora você tem tudo que precisa para começar! 

**Próximo passo sugerido**: 
1. Rode `./setup.sh`
2. Abra **DEVELOPMENT_PLAN.md**
3. Comece o Sprint 1, Task 1.1

Qualquer dúvida, consulte esta documentação.

**Let's build something amazing! 🚀💚**
