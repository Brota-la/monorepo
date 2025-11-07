# 🐳 Setup Rápido com Docker - Brota.la

**Sem necessidade de instalar PostgreSQL localmente!**

---

## ⚡ Quick Start (10 minutos)

### 1. Pré-requisitos

- **Docker Desktop** instalado ([Download aqui](https://www.docker.com/get-started))
- **Node.js 18+** instalado
- **Git** instalado

### 2. Setup

```bash
# Clone ou navegue até o projeto
cd brota-la

# Copie .env
cp .env.example .env

# Gere secrets automaticamente
echo "NEXTAUTH_SECRET=$(openssl rand -base64 32)" >> .env
echo "IP_SALT=$(openssl rand -hex 32)" >> .env

# Inicie PostgreSQL e Redis no Docker
make dev
# ou: docker-compose -f docker-compose.dev.yml up -d

# Instale dependências
npm install

# Aplique schema do banco
npx prisma db push

# Inicie a aplicação
npm run dev
```

### 3. Acesse

✅ **Aplicação**: http://localhost:3000  
✅ **Prisma Studio** (GUI do banco): http://localhost:5555 (rode `make studio`)  
✅ **PostgreSQL**: localhost:5432  
✅ **Redis**: localhost:6379  

---

## 🎯 Comandos Úteis

```bash
# Ver todos os comandos disponíveis
make help

# Desenvolvimento
make dev          # Inicia PostgreSQL + Redis
make down         # Para os serviços
make logs         # Ver logs

# Database
make studio       # Abre GUI do banco
make seed         # Popula com dados
make db-reset     # Reseta banco

# Limpeza
make clean        # Remove containers e volumes
```

---

## 📚 Documentação Completa

- **[DOCKER_GUIDE.md](DOCKER_GUIDE.md)** - Guia completo de Docker
- **[QUICKSTART.md](QUICKSTART.md)** - Setup detalhado (com e sem Docker)
- **[MONOREPO_INTEGRATION.md](MONOREPO_INTEGRATION.md)** - Como integrar ao GitHub
- **[DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md)** - Roadmap de desenvolvimento

---

## 🐳 Por que Docker?

✅ **Zero configuração** - Não precisa instalar PostgreSQL  
✅ **Ambiente isolado** - Não conflita com outras instalações  
✅ **Consistente** - Mesmo ambiente para todo o time  
✅ **Fácil limpeza** - `make clean` e tudo limpo  
✅ **Produção-ready** - Deploy facilitado  

---

## 🔧 Configurações Necessárias

Após setup inicial, configure no `.env`:

```env
# OAuth (Google)
GOOGLE_CLIENT_ID="seu-client-id"
GOOGLE_CLIENT_SECRET="seu-client-secret"

# OAuth (Apple) - opcional
APPLE_ID="seu-apple-id"
APPLE_SECRET="seu-apple-secret"

# OAuth (Instagram via Facebook) - opcional
FACEBOOK_CLIENT_ID="seu-facebook-id"
FACEBOOK_CLIENT_SECRET="seu-facebook-secret"
```

**Como obter credenciais OAuth**:
- Google: https://console.cloud.google.com
- Apple: https://developer.apple.com
- Facebook: https://developers.facebook.com

---

## 🚀 Próximos Passos

1. ✅ Setup com Docker concluído
2. 📝 Configure OAuth providers
3. 🔗 Integre ao monorepo GitHub (veja MONOREPO_INTEGRATION.md)
4. 💻 Comece desenvolvimento (veja DEVELOPMENT_PLAN.md)

---

## ❓ Problemas?

### Porta 5432 já em uso
```bash
# Pare PostgreSQL local
brew services stop postgresql  # macOS
sudo systemctl stop postgresql # Linux
```

### Docker não encontrado
```bash
# Instale Docker Desktop
# macOS/Windows: https://www.docker.com/get-started
# Linux: sudo apt install docker.io docker-compose
```

### Erro de permissão
```bash
# Linux: adicione seu usuário ao grupo docker
sudo usermod -aG docker $USER
# Faça logout e login novamente
```

---

**Ambiente pronto! Bora desenvolver! 🚀🌱**

Veja [DOCKER_GUIDE.md](DOCKER_GUIDE.md) para guia completo.
