# ⚡ Setup Rápido - Brota.la

**Estrutura do projeto agora está completa!**

---

## 🚀 Quick Start (5 minutos)

### 1. Instale Docker Desktop
👉 https://www.docker.com/get-started

### 2. Clone/Baixe o projeto
```bash
# Se ainda não fez
cd /caminho/para/brota-la
```

### 3. Configure .env
```bash
cp .env.example .env

# Gere secrets automaticamente
echo "NEXTAUTH_SECRET=$(openssl rand -base64 32)" >> .env
echo "IP_SALT=$(openssl rand -hex 32)" >> .env
```

### 4. Inicie PostgreSQL e Redis
```bash
make dev
# ou: docker-compose -f docker-compose.dev.yml up -d
```

Aguarde ~10 segundos para os serviços iniciarem.

### 5. Instale dependências
```bash
npm install
```

### 6. Aplique schema do banco
```bash
npx prisma db push
```

### 7. Rode o projeto
```bash
npm run dev
```

### 8. Acesse!
✅ **Aplicação**: http://localhost:3000  
✅ **API Health**: http://localhost:3000/api/health  
✅ **Teste slug**: http://localhost:3000/teste  

---

## 📂 Estrutura Criada

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Estilos globais
│   ├── [slug]/
│   │   └── page.tsx        # Redirecionamento
│   └── api/
│       └── health/
│           └── route.ts    # Health check
└── lib/
    ├── prisma.ts           # Cliente Prisma
    ├── slug-generator.ts   # Gerador de slugs
    ├── analytics.ts        # Sistema de tracking
    └── coins.ts            # BrotaCoins
```

---

## ✅ Checklist

- [ ] Docker Desktop instalado e rodando
- [ ] `make dev` executado (PostgreSQL + Redis ativos)
- [ ] `npm install` concluído
- [ ] `.env` configurado
- [ ] `npx prisma db push` executado
- [ ] `npm run dev` rodando
- [ ] http://localhost:3000 mostrando a homepage
- [ ] Nenhum erro no terminal

---

## 🐛 Problemas Comuns

### Erro: "Couldn't find any `pages` or `app` directory"
✅ **Resolvido!** A estrutura `src/app/` foi criada.

### Erro: "Cannot find module './globals.css'"
```bash
# Certifique-se de que o arquivo existe
ls -la src/app/globals.css
```

### Erro: "Port 5432 already in use"
```bash
# Pare o PostgreSQL local
brew services stop postgresql  # macOS
sudo systemctl stop postgresql # Linux
```

### Erro: "Docker daemon not running"
```bash
# Inicie o Docker Desktop
# Aguarde o ícone ficar verde
```

### Erro: Prisma não conecta
```bash
# Verifique se os containers estão rodando
docker ps

# Devem aparecer:
# brota-postgres-dev
# brota-redis-dev

# Se não estiverem, reinicie:
make down
make dev
```

---

## 🎯 Próximos Passos

Agora que o projeto está rodando:

### 1. Configure OAuth (Google)

**Google Cloud Console**: https://console.cloud.google.com

1. Crie projeto ou use existente
2. APIs & Services > Credentials
3. Create credentials > OAuth 2.0 Client ID
4. Application type: Web application
5. Authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
6. Copie Client ID e Secret

Adicione no `.env`:
```env
GOOGLE_CLIENT_ID="seu-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="seu-client-secret"
```

### 2. Explore a estrutura

```bash
# Abra Prisma Studio (GUI do banco)
make studio
# ou: npx prisma studio

# Ver logs do Docker
make logs

# Status dos containers
docker ps
```

### 3. Comece a desenvolver!

Siga o **DEVELOPMENT_PLAN.md**:
- Sprint 1: Implementar autenticação
- Sprint 2: API de criação de URLs
- Sprint 3: Dashboard
- etc.

---

## 📚 Documentação

- **DOCKER_README.md** - Guia Docker completo
- **DEVELOPMENT_PLAN.md** - Roadmap de 6 semanas
- **ARCHITECTURE.md** - Decisões técnicas
- **COMMANDS.md** - Cheatsheet de comandos

---

## 🛠️ Comandos Úteis

```bash
# Docker
make dev       # Inicia banco
make down      # Para tudo
make logs      # Ver logs
make studio    # GUI do banco
make clean     # Limpa tudo

# Next.js
npm run dev    # Desenvolvimento
npm run build  # Build produção
npm run start  # Roda build

# Prisma
npx prisma studio      # GUI
npx prisma db push     # Aplica schema
npx prisma generate    # Gera client
```

---

## ✨ O que está funcionando

✅ Homepage com design moderno  
✅ Roteamento dinâmico (`/[slug]`)  
✅ API de health check  
✅ Banco de dados PostgreSQL (Docker)  
✅ Redis para cache (Docker)  
✅ Hot reload no desenvolvimento  
✅ TypeScript configurado  
✅ TailwindCSS funcionando  
✅ Prisma Client gerado  

---

## 🚧 O que precisa implementar

Seguindo o DEVELOPMENT_PLAN.md:

**Sprint 1**:
- [ ] NextAuth.js configurado
- [ ] Login com Google/Apple
- [ ] Middleware de autenticação

**Sprint 2**:
- [ ] POST /api/urls/create
- [ ] Integrar slug-generator.ts
- [ ] Lógica de redirecionamento real

**Sprint 3**:
- [ ] Dashboard do usuário
- [ ] Lista de URLs
- [ ] Analytics básico

---

**Projeto rodando! Bora desenvolver! 🚀🌱**
