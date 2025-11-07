# 🔄 Guia de Integração ao Monorepo Brota.la

Este guia mostrará como integrar o código gerado no seu monorepo existente.

---

## 📋 Pré-requisitos

1. Acesso ao repositório: https://github.com/Brota-la/monorepo
2. Git configurado localmente
3. Permissões de push no repositório

---

## 🚀 Opção 1: Integração Completa (Recomendado)

### Passo 1: Clone o monorepo (se ainda não tiver)

```bash
# Clone o repositório
git clone https://github.com/Brota-la/monorepo.git
cd monorepo

# Verifique a estrutura atual
ls -la
```

### Passo 2: Crie uma nova branch

```bash
# Crie e mude para a branch de desenvolvimento
git checkout -b feature/initial-setup

# Ou se preferir outro nome:
# git checkout -b dev/brota-la-mvp
# git checkout -b feature/mvp-foundation
```

### Passo 3: Copie os arquivos do projeto gerado

Você tem duas opções:

#### 3A. Se o monorepo tiver uma estrutura de apps:

```bash
# Estrutura esperada: monorepo/apps/web ou monorepo/packages/web
# Ajuste conforme sua estrutura

# Copie para o diretório apropriado
cp -r /caminho/para/brota-la/* apps/web/
# ou
cp -r /caminho/para/brota-la/* packages/web/
```

#### 3B. Se for colocar na raiz:

```bash
# Copie os arquivos para a raiz do monorepo
cp -r /caminho/para/brota-la/* .

# Mantenha os arquivos importantes do monorepo
# (não sobrescreva .git, README.md do monorepo, etc)
```

### Passo 4: Organize a estrutura

Dependendo da estrutura do seu monorepo, você pode querer organizar assim:

```
monorepo/
├── apps/
│   └── web/                    # Aplicação Next.js principal
│       ├── src/
│       ├── prisma/
│       ├── package.json
│       └── ...
├── packages/
│   ├── database/              # Schema Prisma compartilhado (opcional)
│   ├── ui/                    # Componentes compartilhados (futuro)
│   └── analytics/             # Lib de analytics (futuro)
├── docs/                      # Toda a documentação
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── ARCHITECTURE.md
│   └── ...
└── package.json               # Root package.json (se usar workspaces)
```

### Passo 5: Ajuste o package.json (se usar workspaces)

Se o seu monorepo usa workspaces (Turborepo, Nx, pnpm workspaces):

```json
// root package.json
{
  "name": "brota-la-monorepo",
  "private": true,
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "lint": "turbo run lint"
  }
}
```

```json
// apps/web/package.json
{
  "name": "@brota-la/web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

### Passo 6: Commit e Push

```bash
# Adicione todos os arquivos
git add .

# Verifique o que será commitado
git status

# Commit
git commit -m "feat: initial MVP setup

- Add Next.js 14 project structure
- Add Prisma schema with 15 models
- Add slug generator, analytics, and coins systems
- Add comprehensive documentation
- Setup authentication with NextAuth
- Configure TailwindCSS and shadcn/ui"

# Push para o GitHub
git push origin feature/initial-setup
```

### Passo 7: Crie um Pull Request

1. Vá para: https://github.com/Brota-la/monorepo
2. Clique em "Compare & pull request"
3. Preencha a descrição do PR:

```markdown
## 🌱 Initial MVP Setup

### O que foi adicionado?

- ✅ Next.js 14 com App Router
- ✅ TypeScript completo
- ✅ Prisma ORM com 15 models
- ✅ Sistema de slugs inteligentes em português
- ✅ Sistema de BrotaCoins
- ✅ Analytics completo
- ✅ Documentação extensiva (8 arquivos)

### Estrutura

- `/apps/web` - Aplicação principal
- `/docs` - Documentação completa
- Core libraries implementadas:
  - `slug-generator.ts` - Geração inteligente de URLs
  - `analytics.ts` - Tracking e métricas
  - `coins.ts` - Sistema de gamificação

### Próximos Passos

1. Setup do banco de dados (Supabase)
2. Configurar variáveis de ambiente
3. Implementar páginas e API routes
4. Seguir o DEVELOPMENT_PLAN.md

### Documentação

Veja `/docs/INDEX.md` para navegação completa da documentação.
```

4. Crie o PR e aguarde review (ou faça merge se tiver permissão)

---

## 🚀 Opção 2: Comandos Diretos (Script Automatizado)

Salve este script como `integrate.sh`:

```bash
#!/bin/bash

# Configurações
REPO_URL="https://github.com/Brota-la/monorepo.git"
BRANCH_NAME="feature/initial-setup"
PROJECT_SOURCE="/caminho/para/brota-la"  # AJUSTE ESTE CAMINHO!

echo "🌱 Brota.la - Integração ao Monorepo"
echo "====================================="
echo ""

# 1. Clone (se não existir)
if [ ! -d "monorepo" ]; then
    echo "📥 Clonando repositório..."
    git clone $REPO_URL monorepo
fi

cd monorepo

# 2. Atualizar main
echo "🔄 Atualizando branch principal..."
git checkout main
git pull origin main

# 3. Criar branch
echo "🌿 Criando branch $BRANCH_NAME..."
git checkout -b $BRANCH_NAME

# 4. Copiar arquivos
echo "📁 Copiando arquivos do projeto..."

# Ajuste estes caminhos conforme sua estrutura de monorepo
mkdir -p apps/web
cp -r $PROJECT_SOURCE/* apps/web/

# Copiar documentação para /docs
mkdir -p docs
cp $PROJECT_SOURCE/*.md docs/
cp $PROJECT_SOURCE/BANNER.txt docs/

# 5. Git add
echo "➕ Adicionando arquivos ao git..."
git add .

# 6. Status
echo ""
echo "📊 Status dos arquivos:"
git status --short

# 7. Commit
echo ""
read -p "Fazer commit? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    git commit -m "feat: initial MVP setup

- Add Next.js 14 project structure
- Add Prisma schema with 15 models
- Add core libraries (slugs, analytics, coins)
- Add comprehensive documentation
- Setup authentication and database
- Configure TailwindCSS and shadcn/ui"
    
    echo "✅ Commit realizado!"
fi

# 8. Push
echo ""
read -p "Fazer push para o GitHub? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    git push origin $BRANCH_NAME
    echo "✅ Push realizado!"
    echo ""
    echo "🎉 Agora crie um Pull Request em:"
    echo "   $REPO_URL/compare/$BRANCH_NAME"
fi

echo ""
echo "✨ Integração concluída!"
```

### Usar o script:

```bash
# 1. Ajuste o caminho PROJECT_SOURCE no script
# 2. Torne executável
chmod +x integrate.sh

# 3. Execute
./integrate.sh
```

---

## 🛠️ Opção 3: Integração Manual Passo a Passo

### Se você já está no diretório do monorepo:

```bash
# 1. Vá para o monorepo
cd /caminho/para/monorepo

# 2. Atualize a main
git checkout main
git pull origin main

# 3. Crie nova branch
git checkout -b feature/initial-setup

# 4. Crie estrutura (ajuste conforme seu monorepo)
mkdir -p apps/web
mkdir -p docs

# 5. Copie os arquivos
# Da pasta do projeto gerado para o monorepo:
cp -r /caminho/para/brota-la/src apps/web/
cp -r /caminho/para/brota-la/prisma apps/web/
cp /caminho/para/brota-la/package.json apps/web/
cp /caminho/para/brota-la/*.config.* apps/web/
cp /caminho/para/brota-la/.env.example apps/web/
cp /caminho/para/brota-la/.gitignore apps/web/
cp /caminho/para/brota-la/*.md docs/
cp /caminho/para/brota-la/setup.sh .

# 6. Commit
git add .
git commit -m "feat: initial MVP setup"

# 7. Push
git push origin feature/initial-setup

# 8. Abra o GitHub e crie o PR
```

---

## 📂 Estruturas de Monorepo Comuns

### Turborepo:

```
monorepo/
├── apps/
│   └── web/              # Seu app Next.js aqui
├── packages/
│   ├── ui/              # Componentes compartilhados (futuro)
│   ├── database/        # Prisma schema (opcional)
│   └── typescript-config/
├── turbo.json
└── package.json
```

### Nx:

```
monorepo/
├── apps/
│   └── web/              # Seu app Next.js aqui
├── libs/
│   ├── ui/
│   └── data-access/
├── nx.json
└── package.json
```

### PNPM Workspaces:

```
monorepo/
├── apps/
│   └── web/              # Seu app Next.js aqui
├── packages/
│   └── shared/
├── pnpm-workspace.yaml
└── package.json
```

---

## ✅ Checklist de Integração

Após integrar, verifique:

- [ ] Arquivos copiados corretamente
- [ ] `package.json` configurado
- [ ] `.env.example` presente
- [ ] Documentação em `/docs` ou raiz
- [ ] Estrutura de pastas organizada
- [ ] Git add + commit + push realizado
- [ ] Pull Request criado
- [ ] CI/CD não quebrou (se houver)

---

## 🎯 Depois da Integração

1. **Configure o ambiente no GitHub**:
   - Adicione secrets: `DATABASE_URL`, `NEXTAUTH_SECRET`, etc
   - Configure GitHub Actions (se houver)

2. **Setup local do time**:
   ```bash
   git checkout feature/initial-setup
   npm install
   cp .env.example .env
   # Editar .env
   npx prisma db push
   npm run dev
   ```

3. **Próximos PRs**:
   - Siga o DEVELOPMENT_PLAN.md
   - Crie branches por feature
   - Mantenha PRs pequenos e focados

---

## 🐛 Troubleshooting

### "Conflito de arquivos"
Se já existem arquivos no monorepo:
- Faça backup dos arquivos existentes
- Resolva conflitos manualmente
- Ou crie em subdiretório: `apps/brota-web`

### "Push rejeitado"
```bash
git pull origin feature/initial-setup --rebase
git push origin feature/initial-setup
```

### "Branch protection"
Se o repo tiver proteção:
- Crie o PR normalmente
- Aguarde reviews/CI
- Merge quando aprovado

---

## 📞 Suporte

Se houver problemas:
1. Verifique a estrutura do monorepo existente
2. Consulte README.md do monorepo
3. Ajuste os caminhos conforme necessário
4. Entre em contato com o time

---

**Pronto para integrar! 🚀🌱**

Escolha a opção que melhor se adapta à estrutura do seu monorepo e siga em frente!
