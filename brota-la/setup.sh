#!/bin/bash

# 🌱 Brota.la - Setup Script
# Este script automatiza o setup inicial do projeto

set -e  # Exit on error

echo "🌱 Brota.la - Setup Automatizado"
echo "================================"
echo ""

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Função para printar com cor
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# 1. Verificar Node.js
echo "Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    print_success "Node.js instalado: $NODE_VERSION"
    
    # Verificar se é versão 18+
    NODE_MAJOR=$(echo $NODE_VERSION | cut -d'.' -f1 | sed 's/v//')
    if [ "$NODE_MAJOR" -lt 18 ]; then
        print_error "Node.js 18+ é necessário. Você tem v$NODE_MAJOR"
        exit 1
    fi
else
    print_error "Node.js não encontrado. Instale em: https://nodejs.org"
    exit 1
fi

# 2. Instalar dependências
echo ""
echo "Instalando dependências..."
if npm install; then
    print_success "Dependências instaladas"
else
    print_error "Erro ao instalar dependências"
    exit 1
fi

# 3. Verificar PostgreSQL (opcional)
echo ""
echo "Verificando PostgreSQL..."
if command -v psql &> /dev/null; then
    print_success "PostgreSQL instalado"
else
    print_warning "PostgreSQL não encontrado localmente"
    echo "  Você pode usar Supabase (https://supabase.com) como alternativa"
fi

# 4. Criar .env se não existir
echo ""
if [ ! -f .env ]; then
    echo "Criando arquivo .env..."
    cp .env.example .env
    
    # Gerar secrets automaticamente
    NEXTAUTH_SECRET=$(openssl rand -base64 32)
    IP_SALT=$(openssl rand -hex 32)
    
    # Substituir no .env
    sed -i.bak "s|your-secret-key-here|$NEXTAUTH_SECRET|g" .env
    sed -i.bak "s|random-salt-for-ip-hashing|$IP_SALT|g" .env
    rm .env.bak 2>/dev/null || true
    
    print_success ".env criado com secrets gerados"
    print_warning "Configure DATABASE_URL e OAuth credentials no .env"
else
    print_success ".env já existe"
fi

# 5. Prisma
echo ""
echo "Configurando Prisma..."
if [ -n "$DATABASE_URL" ] || grep -q "postgresql://" .env 2>/dev/null; then
    echo "Aplicando schema do banco..."
    if npx prisma db push; then
        print_success "Schema aplicado ao banco"
    else
        print_warning "Não foi possível aplicar schema (configure DATABASE_URL no .env)"
    fi
else
    print_warning "DATABASE_URL não configurado no .env"
    echo "  Configure e rode: npx prisma db push"
fi

# 6. Verificar shadcn/ui
echo ""
echo "Verificando shadcn/ui..."
if [ ! -f "components.json" ]; then
    print_warning "shadcn/ui não inicializado"
    echo "  Rode: npx shadcn-ui@latest init"
else
    print_success "shadcn/ui configurado"
fi

# 7. Summary
echo ""
echo "================================"
echo "🎉 Setup Completo!"
echo "================================"
echo ""
echo "Próximos passos:"
echo ""
echo "1. Configure o arquivo .env:"
echo "   - DATABASE_URL (PostgreSQL ou Supabase)"
echo "   - GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET"
echo ""
echo "2. Aplique o schema do banco:"
echo "   npx prisma db push"
echo ""
echo "3. Rode o projeto:"
echo "   npm run dev"
echo ""
echo "4. Acesse: http://localhost:3000"
echo ""
echo "📚 Documentação completa em:"
echo "   - README.md"
echo "   - QUICKSTART.md"
echo "   - DEVELOPMENT_PLAN.md"
echo ""
print_success "Brota lá! 🌱"
