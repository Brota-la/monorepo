#!/bin/bash

# 🌱 Brota.la - Script de Integração ao Monorepo
# Execute este script para integrar o código ao seu monorepo do GitHub

set -e

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${GREEN}╔═══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║      🌱 Brota.la - Integração ao Monorepo GitHub 🌱          ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Configurações
REPO_URL="https://github.com/Brota-la/monorepo.git"
BRANCH_NAME="feature/initial-mvp-setup"
MONOREPO_DIR="monorepo"

# Diretório do projeto gerado (assumindo que o script está na raiz)
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}📍 Diretório do projeto: $PROJECT_DIR${NC}"
echo ""

# Verificar se git está instalado
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git não encontrado. Instale o Git primeiro.${NC}"
    exit 1
fi

echo -e "${YELLOW}Este script irá:${NC}"
echo "  1. Clonar o monorepo (se não existir)"
echo "  2. Criar branch: $BRANCH_NAME"
echo "  3. Copiar arquivos do projeto"
echo "  4. Fazer commit"
echo "  5. Push para o GitHub"
echo ""

read -p "Continuar? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Cancelado."
    exit 0
fi

# Criar diretório temporário
WORK_DIR="$(mktemp -d)"
cd "$WORK_DIR"

echo ""
echo -e "${BLUE}📥 Clonando repositório...${NC}"
git clone $REPO_URL $MONOREPO_DIR
cd $MONOREPO_DIR

echo ""
echo -e "${BLUE}🔍 Verificando estrutura do monorepo...${NC}"
ls -la

# Detectar estrutura do monorepo
if [ -d "apps" ]; then
    echo -e "${GREEN}✓ Detectado estrutura com /apps${NC}"
    TARGET_DIR="apps/web"
    DOCS_DIR="docs"
elif [ -d "packages" ]; then
    echo -e "${GREEN}✓ Detectado estrutura com /packages${NC}"
    TARGET_DIR="packages/web"
    DOCS_DIR="docs"
else
    echo -e "${YELLOW}⚠ Estrutura não detectada, usando raiz${NC}"
    TARGET_DIR="."
    DOCS_DIR="docs"
fi

echo ""
echo -e "${BLUE}📁 Target: $TARGET_DIR${NC}"
echo -e "${BLUE}📚 Docs: $DOCS_DIR${NC}"

# Atualizar main
echo ""
echo -e "${BLUE}🔄 Atualizando branch principal...${NC}"
git checkout main
git pull origin main

# Criar nova branch
echo ""
echo -e "${BLUE}🌿 Criando branch: $BRANCH_NAME${NC}"
git checkout -b $BRANCH_NAME 2>/dev/null || git checkout $BRANCH_NAME

# Criar diretórios
echo ""
echo -e "${BLUE}📁 Criando estrutura de diretórios...${NC}"
mkdir -p $TARGET_DIR
mkdir -p $DOCS_DIR

# Copiar arquivos do projeto
echo ""
echo -e "${BLUE}📋 Copiando arquivos...${NC}"

# Copiar código fonte
if [ -d "$PROJECT_DIR/src" ]; then
    echo "  → src/"
    cp -r "$PROJECT_DIR/src" "$TARGET_DIR/"
fi

if [ -d "$PROJECT_DIR/prisma" ]; then
    echo "  → prisma/"
    cp -r "$PROJECT_DIR/prisma" "$TARGET_DIR/"
fi

# Copiar arquivos de configuração
for file in package.json tsconfig.json next.config.js tailwind.config.ts .env.example .gitignore; do
    if [ -f "$PROJECT_DIR/$file" ]; then
        echo "  → $file"
        cp "$PROJECT_DIR/$file" "$TARGET_DIR/"
    fi
done

# Copiar documentação
echo "  → Documentação"
for file in "$PROJECT_DIR"/*.md; do
    if [ -f "$file" ]; then
        cp "$file" "$DOCS_DIR/"
    fi
done

# Copiar scripts
if [ -f "$PROJECT_DIR/setup.sh" ]; then
    echo "  → setup.sh"
    cp "$PROJECT_DIR/setup.sh" .
fi

if [ -f "$PROJECT_DIR/BANNER.txt" ]; then
    cp "$PROJECT_DIR/BANNER.txt" "$DOCS_DIR/"
fi

# Criar README no target dir se não existir
if [ ! -f "$TARGET_DIR/README.md" ]; then
    cat > "$TARGET_DIR/README.md" << 'README_EOF'
# 🌱 Brota.la Web App

Aplicação Next.js principal do Brota.la - Encurtador de URLs inteligente.

## 🚀 Quick Start

```bash
# Instalar dependências
npm install

# Configurar ambiente
cp .env.example .env
# Edite o .env com suas credenciais

# Setup do banco
npx prisma db push

# Rodar desenvolvimento
npm run dev
```

## 📚 Documentação

Veja `/docs/INDEX.md` para toda a documentação do projeto.

## 🛠️ Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Rodar build
- `npm run lint` - ESLint
- `npm run db:push` - Aplicar schema do Prisma
- `npm run db:studio` - Abrir Prisma Studio

## 📖 Documentação Técnica

- [Architecture](/docs/ARCHITECTURE.md)
- [Development Plan](/docs/DEVELOPMENT_PLAN.md)
- [Quick Start](/docs/QUICKSTART.md)
README_EOF
fi

# Git status
echo ""
echo -e "${BLUE}📊 Arquivos adicionados:${NC}"
git add .
git status --short | head -20
echo ""

# Verificar se há mudanças
if git diff --staged --quiet; then
    echo -e "${YELLOW}⚠ Nenhuma mudança detectada. Talvez os arquivos já existam?${NC}"
    exit 0
fi

# Commit
echo ""
read -p "Fazer commit? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}💾 Criando commit...${NC}"
    
    git commit -m "feat: initial MVP setup - Brota.la

✨ Features:
- Add Next.js 14 with App Router
- Add TypeScript configuration
- Add Prisma ORM with 15 models (User, Url, Click, Coins, etc)
- Add TailwindCSS + shadcn/ui
- Add NextAuth.js authentication

🔧 Core Libraries:
- slug-generator.ts: Intelligent Portuguese slug generation
- analytics.ts: Complete tracking system (device, geo, UTM)
- coins.ts: BrotaCoins gamification system

📚 Documentation:
- Complete architecture documentation
- 6-week development roadmap
- Setup guides and quickstart
- Commands cheatsheet

🎯 What's Next:
Follow /docs/DEVELOPMENT_PLAN.md for Sprint 1 tasks:
- Setup database (Supabase)
- Configure OAuth providers
- Implement URL creation API
- Build homepage and dashboard"
    
    echo -e "${GREEN}✓ Commit criado${NC}"
fi

# Push
echo ""
read -p "Fazer push para o GitHub? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}📤 Pushing para GitHub...${NC}"
    
    if git push origin $BRANCH_NAME; then
        echo ""
        echo -e "${GREEN}╔═══════════════════════════════════════════════════════════╗${NC}"
        echo -e "${GREEN}║              ✨ Push realizado com sucesso! ✨            ║${NC}"
        echo -e "${GREEN}╚═══════════════════════════════════════════════════════════╝${NC}"
        echo ""
        echo -e "${BLUE}🎉 Próximos passos:${NC}"
        echo ""
        echo "1. Abra o Pull Request:"
        echo -e "   ${BLUE}https://github.com/Brota-la/monorepo/compare/$BRANCH_NAME${NC}"
        echo ""
        echo "2. Adicione descrição do PR (sugestão):"
        echo "   ────────────────────────────────────────"
        echo "   ## 🌱 Initial MVP Setup"
        echo "   "
        echo "   Setup completo do projeto Brota.la com:"
        echo "   - Next.js 14 + TypeScript"
        echo "   - Prisma com 15 models"
        echo "   - Sistema de slugs inteligentes"
        echo "   - Sistema de BrotaCoins"
        echo "   - Analytics completo"
        echo "   - Documentação extensiva"
        echo "   "
        echo "   Veja /docs/INDEX.md para navegação completa."
        echo "   ────────────────────────────────────────"
        echo ""
        echo "3. Após merge, faça setup local:"
        echo "   git checkout $BRANCH_NAME"
        echo "   cd $TARGET_DIR"
        echo "   npm install"
        echo "   cp .env.example .env"
        echo "   # Edite o .env"
        echo "   npx prisma db push"
        echo "   npm run dev"
        echo ""
        
        # Abrir navegador automaticamente (se possível)
        if command -v xdg-open &> /dev/null; then
            xdg-open "https://github.com/Brota-la/monorepo/compare/$BRANCH_NAME" 2>/dev/null &
        elif command -v open &> /dev/null; then
            open "https://github.com/Brota-la/monorepo/compare/$BRANCH_NAME" 2>/dev/null &
        fi
        
    else
        echo -e "${RED}❌ Erro no push. Verifique suas credenciais e permissões.${NC}"
        exit 1
    fi
else
    echo ""
    echo -e "${YELLOW}Push cancelado. Você pode fazer depois:${NC}"
    echo "  cd $(pwd)"
    echo "  git push origin $BRANCH_NAME"
fi

echo ""
echo -e "${GREEN}✨ Integração concluída!${NC}"
echo ""
echo -e "${BLUE}📂 Monorepo local em: $(pwd)${NC}"
echo ""
