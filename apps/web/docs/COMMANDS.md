# 🛠️ Comandos Úteis - Brota.la

Cheatsheet de comandos para desenvolvimento do Brota.la.

---

## 🚀 Setup Inicial

```bash
# Clone ou navegue até o projeto
cd brota-la

# Setup automatizado (recomendado)
chmod +x setup.sh
./setup.sh

# OU setup manual:
npm install
cp .env.example .env
# Edite .env com suas credenciais
npx prisma db push
```

---

## 📦 NPM Scripts

```bash
# Desenvolvimento
npm run dev              # Inicia dev server (localhost:3000)
npm run build            # Build de produção
npm run start            # Roda build de produção
npm run lint             # ESLint

# Prisma
npm run db:push          # Aplica schema ao banco (dev)
npm run db:studio        # Abre Prisma Studio (GUI)
npm run db:seed          # Popula banco com dados iniciais
```

---

## 🗄️ Prisma CLI

```bash
# Schema
npx prisma format        # Formata schema.prisma
npx prisma validate      # Valida schema.prisma
npx prisma generate      # Gera Prisma Client

# Database
npx prisma db push       # Aplica mudanças (dev, sem migrations)
npx prisma db pull       # Puxa schema do banco para schema.prisma
npx prisma db seed       # Roda seed script

# Migrations (produção)
npx prisma migrate dev   # Cria e aplica migration
npx prisma migrate reset # Reseta banco e aplica todas migrations
npx prisma migrate deploy # Aplica migrations pendentes (produção)

# GUI
npx prisma studio        # Abre interface visual do banco
```

---

## 🎨 shadcn/ui

```bash
# Inicializar (só precisa uma vez)
npx shadcn-ui@latest init

# Adicionar componentes
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add select
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add chart

# Adicionar todos de uma vez
npx shadcn-ui@latest add button card input dialog badge toast avatar dropdown-menu select tabs
```

---

## 🔐 Gerar Secrets

```bash
# NextAuth Secret
openssl rand -base64 32

# IP Salt (para hash de IPs)
openssl rand -hex 32

# Usar no .env:
echo "NEXTAUTH_SECRET=$(openssl rand -base64 32)" >> .env
echo "IP_SALT=$(openssl rand -hex 32)" >> .env
```

---

## 🐘 PostgreSQL (Local)

```bash
# macOS (Homebrew)
brew install postgresql@14
brew services start postgresql@14

# Criar banco
createdb brotala

# Conectar
psql -d brotala

# Linux (Ubuntu/Debian)
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo -u postgres createdb brotala
sudo -u postgres psql
```

---

## 🚀 Vercel CLI

```bash
# Instalar
npm i -g vercel

# Login
vercel login

# Deploy
vercel                   # Preview deployment
vercel --prod            # Production deployment

# Variáveis de ambiente
vercel env add DATABASE_URL production
vercel env add NEXTAUTH_SECRET production

# Logs
vercel logs              # Ver logs
vercel logs --follow     # Seguir logs em tempo real

# Remover deployment
vercel rm [deployment-url]
```

---

## 🐳 Docker (Opcional)

```bash
# PostgreSQL em container
docker run --name brota-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=brotala \
  -p 5432:5432 \
  -d postgres:14

# Redis em container
docker run --name brota-redis \
  -p 6379:6379 \
  -d redis:7-alpine

# Ver logs
docker logs brota-postgres
docker logs brota-redis

# Parar/iniciar
docker stop brota-postgres
docker start brota-postgres
```

---

## 🧪 Testing (Futuro)

```bash
# Instalar Jest + React Testing Library
npm install -D jest @testing-library/react @testing-library/jest-dom

# Rodar testes
npm test                 # Todos os testes
npm test -- --watch      # Watch mode
npm test -- slug         # Testes que contém "slug"

# Coverage
npm test -- --coverage
```

---

## 🔍 Debug

```bash
# Ver logs do Next.js
npm run dev -- --debug

# Verificar porta em uso
lsof -ti:3000            # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Matar processo na porta 3000
kill -9 $(lsof -ti:3000)       # macOS/Linux
taskkill /PID <PID> /F         # Windows

# Limpar cache do Next.js
rm -rf .next
npm run dev
```

---

## 📊 Monitoramento

```bash
# Ver tamanho do build
npm run build
# Veja o output com tamanhos de cada rota

# Análise de bundle (instalar antes)
npm install -D @next/bundle-analyzer

# Adicionar em next.config.js:
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })
# module.exports = withBundleAnalyzer(nextConfig)

# Rodar análise
ANALYZE=true npm run build
```

---

## 🔒 Segurança

```bash
# Verificar vulnerabilidades
npm audit
npm audit fix            # Tenta corrigir automaticamente

# Atualizar dependências
npm outdated             # Ver pacotes desatualizados
npm update               # Atualizar pacotes

# Verificar licenças (opcional)
npx license-checker --summary
```

---

## 📝 Git Flow

```bash
# Criar branch de feature
git checkout -b feature/nome-da-feature

# Commit
git add .
git commit -m "feat: descrição da feature"

# Push
git push origin feature/nome-da-feature

# Merge com main
git checkout main
git pull origin main
git merge feature/nome-da-feature
git push origin main

# Convencional Commits
# feat: nova funcionalidade
# fix: correção de bug
# docs: mudanças na documentação
# style: formatação, etc
# refactor: refatoração de código
# test: adicionar testes
# chore: tarefas de build, etc
```

---

## 🌐 Domínio & DNS

```bash
# Verificar DNS
dig brota.la
nslookup brota.la

# Verificar SSL
openssl s_client -connect brota.la:443

# Teste de performance
curl -w "@-" -o /dev/null -s https://brota.la << 'EOF'
    time_namelookup:  %{time_namelookup}\n
       time_connect:  %{time_connect}\n
    time_appconnect:  %{time_appconnect}\n
      time_redirect:  %{time_redirect}\n
   time_pretransfer:  %{time_pretransfer}\n
 time_starttransfer:  %{time_starttransfer}\n
                    ----------\n
         time_total:  %{time_total}\n
EOF
```

---

## 🎯 Produtividade

```bash
# Aliases úteis (adicione ao ~/.zshrc ou ~/.bashrc)
alias dev="npm run dev"
alias build="npm run build"
alias db="npx prisma studio"
alias push="npx prisma db push"
alias fmt="npx prisma format"

# Recarregar aliases
source ~/.zshrc  # ou source ~/.bashrc
```

---

## 📱 Teste em Diferentes Dispositivos

```bash
# Encontre seu IP local
ifconfig | grep "inet " | grep -v 127.0.0.1

# Inicie o servidor permitindo conexões externas
npm run dev -- -H 0.0.0.0

# Acesse de outro dispositivo na mesma rede
http://SEU-IP-LOCAL:3000
```

---

## 🔄 Backup & Restore

```bash
# Backup do banco (PostgreSQL)
pg_dump brotala > backup_$(date +%Y%m%d).sql

# Restore
psql brotala < backup_20250101.sql

# Backup do .env (criptografado)
gpg -c .env
# Cria .env.gpg (guarde em lugar seguro)

# Restore
gpg -d .env.gpg > .env
```

---

## 📚 Documentação Rápida

```bash
# Gerar documentação de tipos TypeScript
npx typedoc --out docs src/

# Servir documentação
cd docs && python3 -m http.server 8000
```

---

## 🚨 Comandos de Emergência

```bash
# Resetar TUDO (cuidado!)
rm -rf node_modules .next
npm install
npx prisma db push

# Reverter último commit (não pushado)
git reset --soft HEAD~1

# Limpar cache do Git
git rm -r --cached .
git add .
git commit -m "chore: limpar cache"

# Forçar reinstalação de dependências
rm -rf node_modules package-lock.json
npm install
```

---

## ✅ Checklist Diário

```bash
# Ao começar o dia
git pull origin main     # Atualizar código
npm install              # Instalar novas deps
npm run dev              # Iniciar servidor

# Antes de commitar
npm run lint             # Verificar erros
npm run build            # Testar build
git status               # Ver mudanças
git add .                # Adicionar arquivos
git commit -m "..."      # Commitar
git push                 # Enviar

# Fim do dia
git status               # Ver se ficou algo pendente
docker stop brota-postgres brota-redis  # Parar containers (se usar)
```

---

Salve este arquivo como referência rápida! 📌
