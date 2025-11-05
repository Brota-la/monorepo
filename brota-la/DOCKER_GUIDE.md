# 🐳 Guia Docker - Brota.la

Setup completo usando Docker - sem necessidade de instalar PostgreSQL ou Redis localmente!

---

## 📋 Pré-requisitos

- **Docker** instalado ([Download](https://www.docker.com/get-started))
- **Docker Compose** (geralmente vem com Docker Desktop)
- **Node.js 18+** (apenas para rodar Next.js localmente)

### Verificar instalação:
```bash
docker --version
docker-compose --version
```

---

## 🚀 Quick Start (5 minutos)

### Opção 1: Desenvolvimento Recomendado

Rode apenas PostgreSQL e Redis no Docker, Next.js roda localmente (melhor para hot-reload):

```bash
# 1. Inicie os serviços
make dev
# ou: docker-compose -f docker-compose.dev.yml up -d

# 2. Instale dependências
npm install

# 3. Configure .env
cp .env.example .env
# DATABASE_URL já está configurado para Docker!

# 4. Aplique schema do banco
npx prisma db push

# 5. Rode a aplicação
npm run dev
```

✅ **Pronto!** Acesse http://localhost:3000

### Opção 2: Tudo no Docker

Rode tudo containerizado (mais próximo de produção):

```bash
# 1. Configure .env
cp .env.example .env

# 2. Inicie todos os serviços
make up
# ou: docker-compose up -d
```

✅ **Pronto!** Acesse http://localhost:3000

---

## 📦 Arquivos Docker

### `docker-compose.dev.yml` (Recomendado para dev)
Apenas PostgreSQL + Redis. Next.js roda com `npm run dev`.

**Vantagens**:
- ✅ Hot reload funciona perfeitamente
- ✅ Debugging fácil
- ✅ Logs no terminal
- ✅ Mais rápido para desenvolver

### `docker-compose.yml` (Completo)
PostgreSQL + Redis + Next.js + Prisma Studio

**Vantagens**:
- ✅ Setup idêntico para todo time
- ✅ Isola completamente o ambiente
- ✅ Mais próximo de produção

### `Dockerfile`
Imagem otimizada multi-stage da aplicação Next.js.

---

## 🛠️ Comandos Disponíveis

### Via Makefile (Recomendado)

```bash
# Ver todos os comandos
make help

# Desenvolvimento
make dev          # Inicia PostgreSQL + Redis
make up           # Inicia tudo (incluindo Next.js)
make down         # Para tudo
make restart      # Reinicia serviços
make logs         # Ver logs em tempo real

# Database
make seed         # Popula banco com dados
make studio       # Abre Prisma Studio (GUI)
make migrate      # Aplica migrations
make db-reset     # Reseta banco

# Build
make build        # Build das imagens Docker
make prod         # Roda em modo produção

# Limpeza
make clean        # Remove containers e volumes
make clean-all    # Remove tudo (incluindo imagens)

# Outros
make status       # Status dos containers
make shell        # Shell no container Next.js
make psql         # Shell no PostgreSQL
```

### Via Docker Compose

```bash
# Desenvolvimento (apenas banco + redis)
docker-compose -f docker-compose.dev.yml up -d
docker-compose -f docker-compose.dev.yml down

# Completo (tudo)
docker-compose up -d
docker-compose down

# Ver logs
docker-compose logs -f
docker-compose logs -f web
docker-compose logs -f postgres

# Rebuild
docker-compose build
docker-compose up -d --build

# Status
docker-compose ps
```

---

## 🔧 Configuração do .env

O `.env.example` já vem configurado para Docker:

```env
# Database (já configurado para Docker!)
DATABASE_URL="postgresql://brota:brota_dev_password@localhost:5432/brotala?schema=public"

# Redis (já configurado para Docker!)
REDIS_URL="redis://localhost:6379"

# Você precisa configurar apenas:
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
IP_SALT="generate-with-openssl-rand-hex-32"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### Gerar secrets:
```bash
# NEXTAUTH_SECRET
openssl rand -base64 32

# IP_SALT
openssl rand -hex 32
```

---

## 📊 Portas Utilizadas

| Serviço | Porta | URL |
|---------|-------|-----|
| Next.js | 3000 | http://localhost:3000 |
| PostgreSQL | 5432 | localhost:5432 |
| Redis | 6379 | localhost:6379 |
| Prisma Studio | 5555 | http://localhost:5555 |

---

## 🗄️ Gerenciando o Banco de Dados

### Prisma Studio (GUI Visual)

```bash
# Com Makefile
make studio

# Com Docker Compose
docker-compose up prisma-studio

# Direto
npx prisma studio
```

Acesse: http://localhost:5555

### Comandos Prisma

```bash
# Push schema para o banco (dev)
npx prisma db push

# Gerar Prisma Client
npx prisma generate

# Ver dados
npx prisma studio

# Migrations (produção)
npx prisma migrate dev
npx prisma migrate deploy

# Reset completo
npx prisma migrate reset
```

### Conectar via psql

```bash
# Via Makefile
make psql

# Via Docker
docker-compose exec postgres psql -U brota -d brotala

# Via cliente local (se tiver psql instalado)
psql postgresql://brota:brota_dev_password@localhost:5432/brotala
```

### Backup e Restore

```bash
# Backup
docker-compose exec postgres pg_dump -U brota brotala > backup.sql

# Restore
cat backup.sql | docker-compose exec -T postgres psql -U brota -d brotala
```

---

## 🔍 Troubleshooting

### Porta 5432 já em uso

Se você tem PostgreSQL instalado localmente:

```bash
# Parar PostgreSQL local
# macOS
brew services stop postgresql

# Linux
sudo systemctl stop postgresql

# Ou usar porta diferente no docker-compose.dev.yml
ports:
  - "5433:5432"  # Mude para 5433

# E no .env:
DATABASE_URL="postgresql://brota:brota_dev_password@localhost:5433/brotala"
```

### Erro de conexão com banco

```bash
# Verifique se os containers estão rodando
docker ps

# Veja os logs
docker-compose logs postgres

# Reinicie
docker-compose restart postgres
```

### Containers não iniciam

```bash
# Limpe tudo e recomece
make clean-all
make dev

# Ou
docker-compose down -v
docker-compose up -d
```

### Build falha

```bash
# Limpe o cache do Docker
docker builder prune

# Rebuild forçado
docker-compose build --no-cache
```

### Problemas com volumes

```bash
# Liste volumes
docker volume ls

# Remova volumes órfãos
docker volume prune

# Remova volume específico
docker volume rm brota-la_postgres_data
```

---

## 🏗️ Estrutura dos Containers

### Desenvolvimento (`docker-compose.dev.yml`)

```
┌─────────────────────────────────────┐
│  Host Machine (seu computador)     │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Next.js (npm run dev)      │   │
│  │  Port: 3000                 │   │
│  └──────────┬──────────────────┘   │
│             │                       │
│  ┌──────────▼──────────────────┐   │
│  │  Docker                     │   │
│  │  ┌──────────────────────┐   │   │
│  │  │ PostgreSQL:5432      │   │   │
│  │  └──────────────────────┘   │   │
│  │  ┌──────────────────────┐   │   │
│  │  │ Redis:6379           │   │   │
│  │  └──────────────────────┘   │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

### Produção (`docker-compose.yml`)

```
┌─────────────────────────────────────┐
│  Docker                             │
│  ┌──────────────────────────────┐   │
│  │ Next.js:3000                 │   │
│  └──────────┬───────────────────┘   │
│             │                       │
│  ┌──────────▼───────────────────┐   │
│  │ PostgreSQL:5432              │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Redis:6379                   │   │
│  └──────────────────────────────┘   │
│  ┌──────────────────────────────┐   │
│  │ Prisma Studio:5555           │   │
│  └──────────────────────────────┘   │
└─────────────────────────────────────┘
```

---

## 🚀 Deploy com Docker

### Build de Produção

```bash
# Build otimizado
docker-compose -f docker-compose.yml build

# Teste localmente
docker-compose -f docker-compose.yml up

# Push para registry (opcional)
docker tag brota-la:latest seu-registry/brota-la:latest
docker push seu-registry/brota-la:latest
```

### Variáveis de Produção

Crie um `.env.production`:

```env
NODE_ENV=production
DATABASE_URL="postgresql://user:pass@prod-host:5432/brotala"
REDIS_URL="redis://prod-host:6379"
NEXTAUTH_URL="https://brota.la"
NEXTAUTH_SECRET="production-secret"
```

---

## 📝 Dicas de Desenvolvimento

### 1. Hot Reload

Use `docker-compose.dev.yml` + `npm run dev` para melhor experiência.

### 2. Logs em Tempo Real

```bash
# Todos os logs
make logs

# Apenas web
docker-compose logs -f web

# Apenas banco
docker-compose logs -f postgres
```

### 3. Executar Comandos no Container

```bash
# Shell
docker-compose exec web sh

# Comando específico
docker-compose exec web npm run build
```

### 4. Variáveis de Ambiente

Prioridade:
1. `.env.local` (git ignore)
2. `.env.development` ou `.env.production`
3. `.env`
4. `docker-compose.yml`

### 5. Performance

Para melhor performance em desenvolvimento:
- Use volumes nomeados (não bind mounts) para `node_modules`
- Cache de build layers funciona bem no Dockerfile multi-stage

---

## ✅ Checklist de Setup

- [ ] Docker e Docker Compose instalados
- [ ] Projeto clonado
- [ ] `.env` configurado (copiar de `.env.example`)
- [ ] Secrets gerados (NEXTAUTH_SECRET, IP_SALT)
- [ ] `make dev` rodou com sucesso
- [ ] `npm install` executado
- [ ] `npx prisma db push` aplicou schema
- [ ] `npm run dev` iniciou a aplicação
- [ ] http://localhost:3000 está acessível
- [ ] PostgreSQL conectando (verificar em Prisma Studio)

---

## 🎯 Próximos Passos

Agora que o ambiente Docker está rodando:

1. **Configure OAuth** (Google, Apple)
2. **Siga o DEVELOPMENT_PLAN.md**
3. **Comece o Sprint 1**
4. **Implemente as primeiras features**

---

**Ambiente Docker pronto! Bora codar! 🚀🌱**
