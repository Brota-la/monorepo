# 🚀 Quick Start Guide - Brota.la

## Setup em 15 minutos

### Pré-requisitos
- Node.js 18+
- **Docker e Docker Compose** (recomendado) OU PostgreSQL local
- Git

---

### 🐳 Opção A: Com Docker (Recomendado - Sem instalação de PostgreSQL!)

```bash
# 1. Navegue até o diretório do projeto
cd /caminho/para/brota-la

# 2. Copie .env
cp .env.example .env

# 3. Gere secrets
echo "NEXTAUTH_SECRET=$(openssl rand -base64 32)" >> .env
echo "IP_SALT=$(openssl rand -hex 32)" >> .env

# 4. Inicie PostgreSQL e Redis com Docker
make dev
# ou: docker-compose -f docker-compose.dev.yml up -d

# 5. Instale dependências
npm install

# 6. Aplique schema do banco
npx prisma db push

# 7. Rode a aplicação
npm run dev
```

✅ **Pronto!** Acesse http://localhost:3000

**DATABASE_URL já está configurado automaticamente para Docker!**

📚 **Guia completo**: Veja [DOCKER_GUIDE.md](DOCKER_GUIDE.md)

---

### 💻 Opção B: Sem Docker (PostgreSQL local)

```bash
# Instale PostgreSQL se não tiver
# macOS
brew install postgresql
brew services start postgresql

# Crie o banco
createdb brotala

# Configure o .env
cp .env.example .env
```

Edite `.env`:
```env
DATABASE_URL="postgresql://seu-usuario@localhost:5432/brotala?schema=public"
```

#### Opção B: Supabase (Recomendado para começar)

1. Acesse: https://supabase.com
2. Crie conta gratuita
3. Crie novo projeto
4. Copie a DATABASE_URL
5. Cole no `.env`:

```env
DATABASE_URL="postgresql://postgres:[senha]@[host].supabase.co:5432/postgres"
```

### 3. Setup do Banco (2 min)

```bash
# Push do schema
npx prisma db push

# Abra o Prisma Studio para ver o banco (opcional)
npx prisma studio
```

### 4. Configure Auth (5 min)

#### Google OAuth

1. Acesse: https://console.cloud.google.com
2. Crie projeto (ou use existente)
3. APIs & Services > Credentials
4. Criar credenciais > OAuth 2.0 Client ID
5. Tipo: Web application
6. URIs de redirecionamento:
   - `http://localhost:3000/api/auth/callback/google`
7. Copie Client ID e Client Secret

Adicione no `.env`:
```env
GOOGLE_CLIENT_ID="seu-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="seu-client-secret"
```

#### NextAuth Secret

```bash
# Gere um secret aleatório
openssl rand -base64 32

# Cole no .env
NEXTAUTH_SECRET="o-secret-gerado"
NEXTAUTH_URL="http://localhost:3000"
```

#### IP Salt (segurança)

```bash
# Gere outro secret para hash de IPs
openssl rand -hex 32

# Cole no .env
IP_SALT="o-salt-gerado"
```

### 5. Rode o Projeto! (1 min)

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## ✅ Checklist de Configuração

- [ ] Node.js 18+ instalado
- [ ] PostgreSQL rodando (local ou Supabase)
- [ ] `.env` configurado com:
  - [ ] DATABASE_URL
  - [ ] NEXTAUTH_SECRET
  - [ ] NEXTAUTH_URL
  - [ ] GOOGLE_CLIENT_ID
  - [ ] GOOGLE_CLIENT_SECRET
  - [ ] IP_SALT
- [ ] `npm install` executado
- [ ] `npx prisma db push` executado
- [ ] `npm run dev` rodando

---

## 🧪 Teste Rápido

### 1. Crie uma URL Anônima

```bash
# Terminal 2
curl -X POST http://localhost:3000/api/urls/create \
  -H "Content-Type: application/json" \
  -d '{"destinationUrl": "https://youtube.com/watch?v=dQw4w9WgXcQ"}'
```

Resposta esperada:
```json
{
  "success": true,
  "slug": "no-video-a7x9",
  "shortUrl": "http://localhost:3000/no-video-a7x9"
}
```

### 2. Teste o Redirecionamento

Acesse no navegador:
```
http://localhost:3000/no-video-a7x9
```

Deve redirecionar para o YouTube! 🎉

---

## 🐛 Troubleshooting

### Erro: "Can't reach database server"

**Problema**: PostgreSQL não está rodando ou DATABASE_URL errada.

**Solução**:
```bash
# Verifique se Postgres está rodando
brew services list  # macOS
systemctl status postgresql  # Linux

# Teste a conexão
psql -U seu-usuario -d brotala
```

### Erro: "Invalid `prisma.client` invocation"

**Problema**: Schema não foi aplicado ao banco.

**Solução**:
```bash
npx prisma db push
npx prisma generate
```

### Erro: "NEXTAUTH_SECRET is not set"

**Problema**: Variável de ambiente não foi configurada.

**Solução**:
```bash
# Gere um novo secret
openssl rand -base64 32

# Adicione ao .env
echo 'NEXTAUTH_SECRET="seu-secret-aqui"' >> .env
```

### Port 3000 já em uso

**Solução**:
```bash
# Rode em outra porta
PORT=3001 npm run dev

# Ou mate o processo na 3000
lsof -ti:3000 | xargs kill -9
```

---

## 📁 Estrutura Atual do Projeto

```
brota-la/
├── 📄 package.json          ✅ Criado
├── 📄 tsconfig.json         ✅ Criado
├── 📄 next.config.js        ✅ Criado
├── 📄 tailwind.config.ts    ✅ Criado
├── 📄 .env.example          ✅ Criado
├── 📄 .env                  ⚠️  Você precisa criar
├── 📄 README.md             ✅ Criado
├── 📄 ARCHITECTURE.md       ✅ Criado
├── 📄 DEVELOPMENT_PLAN.md   ✅ Criado
│
├── 📁 prisma/
│   └── 📄 schema.prisma     ✅ Criado
│
└── 📁 src/
    └── 📁 lib/
        ├── 📄 slug-generator.ts  ✅ Criado
        ├── 📄 analytics.ts       ✅ Criado
        └── 📄 coins.ts           ✅ Criado
```

---

## 🎯 Próximos Passos Imediatos

### 1. Criar estrutura de pastas do Next.js

```bash
mkdir -p src/app/{api,dashboard,auth}
mkdir -p src/components/{ui,forms,dashboard}
mkdir -p src/lib
```

### 2. Instalar shadcn/ui

```bash
npx shadcn-ui@latest init

# Escolha:
# ✔ TypeScript: Yes
# ✔ Style: Default
# ✔ Base color: Slate
# ✔ CSS variables: Yes
```

### 3. Adicionar componentes base

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add avatar
```

### 4. Criar primeira página

```bash
# Crie src/app/page.tsx
touch src/app/page.tsx
```

```typescript
// src/app/page.tsx
export default function HomePage() {
  return (
    <div className="container mx-auto py-20">
      <h1 className="text-6xl font-bold text-center mb-4">
        🌱 Brota.la
      </h1>
      <p className="text-xl text-center text-muted-foreground">
        Encurtador de URLs inteligente para galera descolada
      </p>
    </div>
  );
}
```

Acesse: http://localhost:3000 🎉

---

## 📚 Recursos Úteis

### Documentação
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- NextAuth: https://next-auth.js.org
- shadcn/ui: https://ui.shadcn.com
- TailwindCSS: https://tailwindcss.com/docs

### Inspiração de Design
- https://dribbble.com/search/url-shortener
- https://www.behance.net/search/projects?search=link%20shortener
- Referências: bit.ly, tinyurl.com, rebrandly.com

### Comunidades
- Discord do Next.js: https://discord.gg/nextjs
- Reddit r/nextjs: https://reddit.com/r/nextjs
- Stack Overflow: Tag `next.js`

---

## 💡 Dicas de Produtividade

### VS Code Extensions Recomendadas
- Prisma
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets
- Pretty TypeScript Errors
- Error Lens
- GitLens

### Atalhos Úteis

```bash
# Prisma
npx prisma studio          # Abre interface visual do banco
npx prisma format          # Formata schema.prisma
npx prisma db push         # Aplica mudanças no banco (dev)
npx prisma migrate dev     # Cria migration (prod)

# Next.js
npm run dev                # Roda em dev mode
npm run build              # Build de produção
npm run start              # Roda build de produção
npm run lint               # ESLint

# Vercel
vercel                     # Deploy preview
vercel --prod              # Deploy produção
```

---

## 🎉 Pronto para Começar!

Agora você tem:
- ✅ Projeto configurado
- ✅ Banco de dados rodando
- ✅ Autenticação (quase) pronta
- ✅ Estrutura base criada
- ✅ Documentação completa

**Próximo arquivo a criar**: `src/lib/prisma.ts` (Cliente do Prisma)

**Depois**: `src/lib/auth.ts` (Config do NextAuth)

**E então**: Começar com as API Routes! 🚀

---

Alguma dúvida no setup? Bora codar! 💻🌱
