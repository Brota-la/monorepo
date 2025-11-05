# Makefile - Brota.la
# Comandos úteis para desenvolvimento com Docker

.PHONY: help up down dev build restart logs clean seed studio

# Comando padrão
help:
	@echo "🌱 Brota.la - Comandos Docker"
	@echo "================================"
	@echo ""
	@echo "Desenvolvimento:"
	@echo "  make dev       - Inicia apenas PostgreSQL e Redis (recomendado)"
	@echo "  make up        - Inicia todos os serviços (incluindo Next.js)"
	@echo "  make down      - Para todos os serviços"
	@echo "  make restart   - Reinicia todos os serviços"
	@echo "  make logs      - Ver logs em tempo real"
	@echo ""
	@echo "Database:"
	@echo "  make seed      - Popula o banco com dados iniciais"
	@echo "  make studio    - Abre Prisma Studio (GUI do banco)"
	@echo "  make migrate   - Aplica migrations do Prisma"
	@echo "  make db-reset  - Reseta o banco de dados"
	@echo ""
	@echo "Build & Deploy:"
	@echo "  make build     - Build das imagens Docker"
	@echo "  make prod      - Inicia em modo produção"
	@echo ""
	@echo "Limpeza:"
	@echo "  make clean     - Remove containers e volumes"
	@echo "  make clean-all - Remove tudo (incluindo imagens)"

# Desenvolvimento (apenas banco + redis)
dev:
	@echo "🚀 Iniciando PostgreSQL e Redis..."
	docker-compose -f docker-compose.dev.yml up -d
	@echo "✅ Serviços rodando!"
	@echo ""
	@echo "PostgreSQL: localhost:5432"
	@echo "Redis: localhost:6379"
	@echo ""
	@echo "Configure o .env e rode:"
	@echo "  npm install"
	@echo "  npx prisma db push"
	@echo "  npm run dev"

# Inicia todos os serviços (incluindo Next.js)
up:
	@echo "🚀 Iniciando todos os serviços..."
	docker-compose up -d
	@echo "✅ Aplicação rodando em http://localhost:3000"

# Para todos os serviços
down:
	@echo "🛑 Parando serviços..."
	docker-compose down
	docker-compose -f docker-compose.dev.yml down
	@echo "✅ Serviços parados"

# Reinicia serviços
restart:
	@echo "🔄 Reiniciando..."
	docker-compose restart

# Ver logs
logs:
	docker-compose logs -f

# Ver logs de um serviço específico
logs-web:
	docker-compose logs -f web

logs-db:
	docker-compose logs -f postgres

logs-redis:
	docker-compose logs -f redis

# Popula banco com dados iniciais
seed:
	@echo "🌱 Populando banco de dados..."
	npm run db:seed
	@echo "✅ Seed concluído"

# Abre Prisma Studio
studio:
	@echo "📊 Abrindo Prisma Studio em http://localhost:5555"
	npx prisma studio

# Aplica migrations
migrate:
	@echo "📦 Aplicando migrations..."
	npx prisma migrate dev
	@echo "✅ Migrations aplicadas"

# Reseta banco de dados
db-reset:
	@echo "⚠️  Resetando banco de dados..."
	@read -p "Tem certeza? (y/N) " confirm; \
	if [ "$$confirm" = "y" ]; then \
		npx prisma migrate reset; \
		echo "✅ Banco resetado"; \
	else \
		echo "❌ Cancelado"; \
	fi

# Build das imagens
build:
	@echo "🏗️  Building Docker images..."
	docker-compose build
	@echo "✅ Build concluído"

# Modo produção
prod:
	@echo "🚀 Iniciando em modo produção..."
	docker-compose -f docker-compose.yml up -d
	@echo "✅ Rodando em produção"

# Limpa containers e volumes
clean:
	@echo "🧹 Limpando containers e volumes..."
	docker-compose down -v
	docker-compose -f docker-compose.dev.yml down -v
	@echo "✅ Limpeza concluída"

# Limpa tudo (incluindo imagens)
clean-all: clean
	@echo "🧹 Removendo imagens Docker..."
	docker-compose down -v --rmi all
	@echo "✅ Limpeza completa"

# Status dos containers
status:
	@echo "📊 Status dos containers:"
	@docker ps -a --filter "name=brota-" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

# Shell no container da aplicação
shell:
	docker-compose exec web sh

# Shell no PostgreSQL
psql:
	docker-compose exec postgres psql -U brota -d brotala
