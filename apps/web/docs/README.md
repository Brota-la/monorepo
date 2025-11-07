# 🌱 Brota.la - Encurtador de URLs Inteligente

Encurtador de URLs moderno e descolado, feito para o público jovem brasileiro. Com analytics poderosos, testes A/B, sistema de gamificação com BrotaCoins e geração inteligente de slugs em português.

## 🎯 Conceito

"Brota lá..." - Todo slug gerado completa naturalmente essa frase:
- `brota.la/na-festa-da-carol` (vídeo retrô)
- `brota.la/na-promo` (oferta)
- `brota.la/no-insta` (perfil social)
- `brota.la/comigo` (convite)

## ✨ Funcionalidades

### Core Features
- ✅ **Encurtamento inteligente**: Geração automática de slugs baseados no conteúdo
- ✅ **Slugs customizados**: Para usuários autenticados
- ✅ **Acesso anônimo**: Criar URLs sem registro (30 dias de validade)
- ✅ **Analytics detalhados**: Device, geolocalização, referrers, UTM tracking
- ✅ **Testes A/B**: Múltiplos destinos com distribuição percentual
- ✅ **QR Codes**: Geração automática (customizável com coins)

### Sistema de BrotaCoins 💰
- Ganhe coins por atividades (login diário, criar URLs, indicações)
- Gaste coins em features premium:
  - Remover ads (50 coins)
  - URLs permanentes (200 coins)
  - Analytics avançados (100 coins)
  - QR Codes customizados (20-100 coins)

### Monetização
- **Ads intermediários**: 75% para anônimos, 40% para logados
- **BrotaCoins**: Sistema de moeda virtual
- **Freemium**: 3 URLs ativas grátis, ilimitadas com coins

### Limites
- **Usuários anônimos**: 3 URLs, 30 dias de validade
- **Usuários free**: 3 URLs simultâneas, até 6 meses, 3 renovações grátis
- **Convites**: Máximo 5 por usuário

## 🏗️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS** + shadcn/ui
- **Recharts** (gráficos)

### Backend
- **Next.js API Routes**
- **PostgreSQL** (Prisma ORM)
- **Redis** (cache opcional)

### Auth
- **NextAuth.js v5**
- Google, Apple, Instagram (via Facebook)

### Analytics
- Geolocalização: `geoip-lite`
- User-Agent parsing: `ua-parser-js`
- QR Code: `qrcode`

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- Redis (opcional, recomendado)

### Setup

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/brota-la.git
cd brota-la
```

2. Instale dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais.

4. Configure o banco de dados:
```bash
npx prisma db push
npx prisma db seed
```

5. Rode o projeto:
```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 📁 Estrutura do Projeto

```
brota-la/
├── prisma/
│   ├── schema.prisma          # Schema do banco
│   └── seed.ts                # Dados iniciais
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/           # Rotas de autenticação
│   │   ├── (dashboard)/      # Dashboard do usuário
│   │   ├── [slug]/           # Página de redirecionamento
│   │   ├── api/              # API Routes
│   │   └── page.tsx          # Homepage
│   ├── components/           # Componentes React
│   │   ├── ui/              # Componentes base (shadcn)
│   │   └── ...
│   └── lib/                  # Utilities
│       ├── analytics.ts      # Sistema de tracking
│       ├── coins.ts          # Sistema de BrotaCoins
│       ├── slug-generator.ts # Gerador de slugs
│       ├── prisma.ts         # Cliente Prisma
│       └── auth.ts           # Config NextAuth
├── public/                   # Assets estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🗄️ Schema do Banco

### Principais Models

#### User
- Informações do usuário
- Sistema de coins (saldo, histórico)
- Streak de login diário
- Sistema de referral (5 convites)

#### Url
- Slug único
- Múltiplos destinos (A/B testing)
- Configurações de ads
- Data de expiração
- Analytics flags

#### Click
- Logs de todos os acessos
- Device, OS, Browser
- Geolocalização (país, região, cidade)
- Referrer e UTM params
- Tracking de ads

#### CoinTransaction
- Histórico completo de coins
- Tipos: earned, spent, purchased, referral, milestone

## 🎮 Sistema de Gamificação

### Ganhar Coins

| Ação | Coins | Limite |
|------|-------|--------|
| Criar conta | 100 | Uma vez |
| Login diário | 5 | 50/mês |
| Criar URL | 2 | 20/dia |
| Indicar amigo | 50 | 5 total |
| 100 cliques | 10 | Por URL |
| 1.000 cliques | 50 | Por URL |
| 10.000 cliques | 200 | Por URL |

### Gastar Coins

| Feature | Custo |
|---------|-------|
| Remover ads | 50 |
| +6 meses validade | 30 |
| URL permanente | 200 |
| Analytics avançados | 100 |
| A/B ilimitados | 150/mês |
| QR customizado | 20-100 |

## 🔐 Segurança & LGPD

- IPs hasheados com salt (SHA-256)
- Session tracking via hash (IP + UserAgent)
- Dados anonimizados para analytics
- Blacklist de domínios maliciosos
- Rate limiting em criação de URLs
- Validação de URLs (previne javascript:, file:)

## 🚀 Roadmap

### MVP (Fase 1) ✅
- [x] Schema do banco completo
- [x] Sistema de slugs inteligente
- [x] Analytics básico
- [x] Sistema de BrotaCoins
- [ ] Autenticação social
- [ ] Criação de URLs (anônimo + logado)
- [ ] Dashboard básico
- [ ] Página de redirecionamento

### Fase 2
- [ ] Testes A/B
- [ ] Geração de QR Codes
- [ ] Sistema de filtros (geo, device)
- [ ] Analytics avançados (gráficos)
- [ ] Sistema de pagamento (compra de coins)

### Fase 3
- [ ] Ads intermediários
- [ ] Marketplace de ads
- [ ] API pública
- [ ] URLs trending
- [ ] Perfis públicos

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com 💚 por [Seu Nome]

---

**Brota lá e encurta sua URL! 🌱**
