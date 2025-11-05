# 🚀 Como Integrar ao Monorepo - Instruções Finais

Você tem **3 opções** para integrar este código ao seu monorepo do GitHub.

---

## 📦 O que você tem aqui

Todos os arquivos do projeto Brota.la estão nesta pasta, prontos para serem integrados ao seu monorepo:

```
brota-la/
├── 📚 Documentação (8 arquivos)
│   ├── INDEX.md
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── ARCHITECTURE.md
│   ├── DEVELOPMENT_PLAN.md
│   ├── EXECUTIVE_SUMMARY.md
│   ├── COMMANDS.md
│   └── MONOREPO_INTEGRATION.md ⭐ (guia completo)
│
├── 💻 Código fonte
│   ├── src/lib/ (3 libraries core)
│   ├── prisma/schema.prisma (15 models)
│   ├── package.json
│   ├── tsconfig.json
│   └── configs...
│
└── 🛠️ Scripts de integração
    ├── integrate-to-monorepo.sh ⭐ (automático)
    └── setup.sh (setup inicial)
```

---

## ✨ Opção 1: Script Automatizado (Mais Fácil)

### Passo 1: Baixe esta pasta
```bash
# Se você está vendo isso no navegador, baixe a pasta completa
# Extraia para algum lugar, exemplo: ~/Downloads/brota-la
```

### Passo 2: Execute o script
```bash
cd ~/Downloads/brota-la  # Ou onde você extraiu

# Torne o script executável
chmod +x integrate-to-monorepo.sh

# Execute
./integrate-to-monorepo.sh
```

### O que o script faz:
1. ✅ Clona o repositório https://github.com/Brota-la/monorepo
2. ✅ Cria branch `feature/initial-mvp-setup`
3. ✅ Detecta estrutura do monorepo (apps/ ou packages/)
4. ✅ Copia todos os arquivos para os lugares certos
5. ✅ Faz commit com mensagem descritiva
6. ✅ Push para o GitHub
7. ✅ Abre o navegador para criar PR

**Pronto!** O script faz tudo automaticamente. Você só precisa criar o Pull Request depois.

---

## 📝 Opção 2: Guia Manual Completo

Prefere fazer manualmente? Leia o arquivo:

**📄 [MONOREPO_INTEGRATION.md](MONOREPO_INTEGRATION.md)**

Este arquivo contém:
- Guia passo a passo detalhado
- 3 opções diferentes de integração
- Adaptações para diferentes estruturas de monorepo
- Troubleshooting completo
- Exemplos de comandos Git

---

## 🔧 Opção 3: Comandos Rápidos (Para Quem Já Conhece Git)

Se você já está familiarizado com Git e monorepos:

```bash
# 1. Clone o monorepo (se ainda não tiver)
git clone https://github.com/Brota-la/monorepo.git
cd monorepo

# 2. Crie branch
git checkout -b feature/initial-mvp-setup

# 3. Copie os arquivos (ajuste os caminhos!)
cp -r /caminho/para/brota-la/src apps/web/
cp -r /caminho/para/brota-la/prisma apps/web/
cp /caminho/para/brota-la/*.json apps/web/
cp /caminho/para/brota-la/*.ts apps/web/
cp /caminho/para/brota-la/*.js apps/web/
cp /caminho/para/brota-la/.* apps/web/
mkdir -p docs && cp /caminho/para/brota-la/*.md docs/

# 4. Commit e push
git add .
git commit -m "feat: initial MVP setup"
git push origin feature/initial-mvp-setup

# 5. Crie PR no GitHub
```

---

## 🎯 Estruturas de Monorepo Suportadas

O script detecta automaticamente estas estruturas:

### ✅ Turborepo / Nx
```
monorepo/
├── apps/
│   └── web/          ← Código vai aqui
└── docs/             ← Documentação vai aqui
```

### ✅ PNPM Workspaces
```
monorepo/
├── packages/
│   └── web/          ← Código vai aqui
└── docs/             ← Documentação vai aqui
```

### ✅ Estrutura Simples
```
monorepo/
├── (raiz)            ← Código na raiz
└── docs/             ← Documentação aqui
```

Se sua estrutura for diferente, edite o script ou use integração manual.

---

## 📋 Depois da Integração

### 1. Criar Pull Request

Acesse: https://github.com/Brota-la/monorepo

Clique em **"Compare & pull request"**

Use esta descrição (copie e cole):

```markdown
## 🌱 Initial MVP Setup - Brota.la

### ✨ O que foi adicionado

- Next.js 14 com App Router e TypeScript
- Prisma ORM com 15 models completos
- Sistema de slugs inteligentes em português
- Sistema de BrotaCoins (gamificação)
- Analytics completo (device, geo, UTM)
- Documentação extensiva (8 arquivos)

### 📁 Estrutura

**Código**: `/apps/web` ou `/packages/web`
- `src/lib/slug-generator.ts` - Geração de URLs inteligentes
- `src/lib/analytics.ts` - Sistema de tracking
- `src/lib/coins.ts` - Sistema de BrotaCoins
- `prisma/schema.prisma` - 15 models (User, Url, Click, etc)

**Documentação**: `/docs`
- Veja `INDEX.md` para navegação completa
- `QUICKSTART.md` para setup em 15 minutos
- `DEVELOPMENT_PLAN.md` para roadmap de 6 semanas

### 🎯 Próximos Passos

1. Setup do banco de dados (Supabase ou local)
2. Configurar variáveis de ambiente (.env)
3. Implementar autenticação (NextAuth + Google/Apple)
4. Seguir Sprint 1 do DEVELOPMENT_PLAN.md

### 📚 Documentação

Toda documentação está em `/docs/INDEX.md`
```

### 2. Após Merge

```bash
# No seu computador local
git checkout main
git pull origin main

# Vá para o diretório do app
cd apps/web  # ou packages/web

# Instale dependências
npm install

# Configure ambiente
cp .env.example .env
# Edite o .env com suas credenciais

# Setup do banco
npx prisma db push

# Rode!
npm run dev
```

Acesse: http://localhost:3000

---

## ⚙️ Configurações Necessárias

Após integrar, você precisará configurar:

### 1. Banco de Dados

**Opção A: Supabase (Recomendado)**
1. Acesse https://supabase.com
2. Crie conta e projeto
3. Copie a DATABASE_URL
4. Cole no `.env`

**Opção B: PostgreSQL Local**
```bash
# macOS
brew install postgresql
brew services start postgresql
createdb brotala

# Linux
sudo apt install postgresql
sudo systemctl start postgresql
sudo -u postgres createdb brotala
```

### 2. OAuth (Google)

1. Acesse https://console.cloud.google.com
2. Crie projeto
3. APIs & Services > Credentials
4. Criar OAuth 2.0 Client ID
5. Adicione redirect: `http://localhost:3000/api/auth/callback/google`
6. Copie Client ID e Secret para `.env`

### 3. Secrets

```bash
# Gere secrets aleatórios
openssl rand -base64 32  # NEXTAUTH_SECRET
openssl rand -hex 32     # IP_SALT

# Adicione ao .env
```

---

## 🐛 Problemas Comuns

### "Permission denied" ao executar script
```bash
chmod +x integrate-to-monorepo.sh
```

### "Git push rejected"
Verifique se tem permissão de push no repositório.
Se necessário, use GitHub CLI:
```bash
gh auth login
```

### "Arquivos já existem"
O script detecta e não sobrescreve. 
Se quiser forçar, delete a branch primeiro:
```bash
git branch -D feature/initial-mvp-setup
git push origin --delete feature/initial-mvp-setup
```

### "Estrutura do monorepo diferente"
Edite o script na seção:
```bash
TARGET_DIR="apps/web"  # Mude aqui
DOCS_DIR="docs"        # E aqui
```

---

## 📞 Precisa de Ajuda?

1. **Documentação**: Leia MONOREPO_INTEGRATION.md
2. **Quickstart**: Veja QUICKSTART.md
3. **Architecture**: Veja ARCHITECTURE.md
4. **Commands**: Veja COMMANDS.md para todos os comandos úteis

---

## ✅ Checklist Final

Antes de considerar concluído:

- [ ] Código integrado ao monorepo
- [ ] Branch criada no GitHub
- [ ] Pull Request aberto
- [ ] PR com descrição completa
- [ ] CI/CD passou (se houver)
- [ ] Merge aprovado
- [ ] Setup local funcionando
- [ ] Time configurou ambiente
- [ ] Primeira página renderizando

---

## 🎉 Próximos Passos

Após integração bem-sucedida:

1. **Sprint 1** - Siga DEVELOPMENT_PLAN.md
   - Implementar autenticação
   - Criar API de URLs
   - Fazer homepage

2. **Sprint 2** - Dashboard
   - Lista de URLs
   - Analytics básico
   - Sistema de coins

3. **Sprint 3-6** - MVP completo
   - Features avançadas
   - Polish
   - Deploy

---

**Bora integrar e começar a desenvolver! 🚀🌱**

Escolha uma das 3 opções acima e siga em frente!
