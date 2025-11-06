# 📋 Brota.la - TODO & Roadmap

Planejamento de features e melhorias para as próximas sprints.

---

## 🎯 Sprint 2: Gerenciamento de Links

### 1. Excluir Link ❌

**Objetivo:** Permitir que usuários excluam links criados.

**Implementação:**
- [ ] Criar API endpoint `DELETE /api/urls/:id`
  - Verificar ownership (usuário é dono do link)
  - Soft delete (marcar `isActive = false`) ou hard delete
  - Retornar confirmação
- [ ] Adicionar botão "Excluir" no `UrlCard`
  - Modal de confirmação: "Tem certeza?"
  - Feedback visual após exclusão
  - Remover card da lista sem reload
- [ ] Adicionar opção "Excluir" no menu da tag cloud
- [ ] Considerar: links excluídos devem redirecionar para onde?
  - Opção 1: Página 404 "Link removido"
  - Opção 2: Manter redirecionamento mas ocultar do dashboard

**Estimativa:** 2-3 horas

---

### 2. Alterar Destino 🔄

**Objetivo:** Permitir que usuários alterem a URL de destino de um link existente.

**Implementação:**
- [ ] Criar API endpoint `PATCH /api/urls/:id`
  - Verificar ownership
  - Validar nova URL de destino
  - Atualizar `Destination.targetUrl`
  - Manter histórico? (considerar tabela `DestinationHistory`)
- [ ] Adicionar botão "Editar" no `UrlCard`
  - Modal com input para nova URL
  - Validação de URL no frontend
  - Preview da nova URL
  - Confirmação e feedback
- [ ] Adicionar opção "Alterar" no menu da tag cloud
- [ ] Considerar: notificar usuário sobre mudança?
- [ ] Considerar: manter analytics separados por versão?

**Estimativa:** 3-4 horas

---

### 3. Menu Contextual na Nuvem de Tags 📋

**Objetivo:** Adicionar menu dropdown em cada tag com ações rápidas.

**Implementação:**
- [ ] Criar componente `TagContextMenu`
  - Dropdown que abre ao clicar na tag
  - Opções:
    - 📋 Copiar Link (já existe, manter)
    - 🌐 Visitar
    - ✏️ Alterar Destino
    - ❌ Remover
  - Fechar ao clicar fora
  - Ícones para cada ação
- [ ] Integrar menu no `TagCloud`
  - Click abre menu (não copia mais)
  - Hover mostra indicador de menu
- [ ] Estilizar menu com Tailwind
  - Sombra e borda
  - Hover states
  - Animação de entrada
- [ ] Responsivo: adaptar para mobile

**Estimativa:** 3-4 horas

---

## 📊 Sprint 3: Analytics & Estatísticas

### 4. Gravar Estatísticas dos Acessos 📈

**Objetivo:** Coletar e armazenar dados detalhados sobre quem acessa os links.

**Dados já coletados (verificar `Click` model):**
- ✅ User Agent (device, browser, OS)
- ✅ IP (hasheado para privacidade)
- ✅ Referer
- ✅ Geolocalização (país, cidade)
- ✅ Session ID
- ✅ Timestamp

**Melhorias a implementar:**
- [ ] Enriquecer dados de geolocalização
  - Usar API de geolocalização mais precisa
  - Armazenar: país, estado, cidade, timezone
- [ ] Detectar bots e crawlers
  - Filtrar analytics de bots conhecidos
  - Flag `isBot` na tabela `Click`
- [ ] Rastrear UTM parameters
  - utm_source, utm_medium, utm_campaign
  - Armazenar em campos separados
- [ ] Rastrear conversões (se aplicável)
  - Pixel de conversão?
  - Webhook para notificações?
- [ ] Otimizar performance
  - Analytics não devem bloquear redirect
  - Usar queue/background job se necessário

**Estimativa:** 4-6 horas

---

### 5. Visualizar Estatísticas 📊

**Objetivo:** Dashboard de analytics para cada link com visualizações interativas.

**Página de Analytics (`/dashboard/[slug]/analytics`):**

#### 5.1. Métricas Gerais
- [ ] Cards com números principais:
  - Total de cliques
  - Cliques únicos (por session)
  - Taxa de cliques (CTR) se aplicável
  - Último acesso
- [ ] Gráfico de linha: cliques ao longo do tempo
  - Filtros: 7 dias, 30 dias, 90 dias, todo período
  - Granularidade: hora, dia, semana, mês

#### 5.2. Origem do Tráfego
- [ ] Gráfico de pizza: Referers
  - Top 10 referers
  - Categoria "Outros"
  - Direto (sem referer)
- [ ] Tabela de referers com contagem
- [ ] Filtro por período

#### 5.3. Dispositivos & Navegadores
- [ ] Gráfico de barras: Dispositivos
  - Desktop, Mobile, Tablet
  - Percentuais
- [ ] Gráfico de barras: Navegadores
  - Chrome, Safari, Firefox, etc.
- [ ] Gráfico de barras: Sistemas Operacionais
  - Windows, macOS, iOS, Android, Linux

#### 5.4. Geolocalização
- [ ] Mapa interativo com pins
  - Usar biblioteca de mapas (Leaflet, Mapbox)
  - Densidade de cliques por região
- [ ] Tabela: Top países
- [ ] Tabela: Top cidades
- [ ] Filtros por região

#### 5.5. Parâmetros UTM
- [ ] Tabela de campanhas (utm_campaign)
- [ ] Tabela de fontes (utm_source)
- [ ] Tabela de mídias (utm_medium)
- [ ] Filtros combinados

#### 5.6. Exportação
- [ ] Botão "Exportar CSV"
  - Todos os dados de cliques
  - Filtros aplicados
- [ ] Botão "Exportar PDF"
  - Relatório formatado com gráficos
  - Logo e branding

**Bibliotecas sugeridas:**
- Gráficos: `recharts` ou `chart.js`
- Mapas: `react-leaflet` ou `mapbox-gl`
- Exportação: `papaparse` (CSV), `jspdf` (PDF)

**Estimativa:** 8-12 horas

---

## 🎨 Sprint 4: Melhorias de UX/UI

### 6. Melhorias Gerais
- [ ] Loading states em todas as ações
- [ ] Toast notifications para feedback
- [ ] Skeleton loaders no dashboard
- [ ] Animações suaves (framer-motion?)
- [ ] Dark mode toggle
- [ ] Acessibilidade (ARIA labels, keyboard navigation)

### 7. Página de Onboarding
- [ ] Tutorial interativo para novos usuários
- [ ] Tooltips explicativos
- [ ] Video demo ou GIF animado

### 8. Página de Perfil
- [ ] Editar nome e email
- [ ] Avatar/foto de perfil
- [ ] Configurações de notificações
- [ ] Histórico de BrotaCoins

---

## 🚀 Sprint 5: Features Avançadas

### 9. QR Codes
- [ ] Gerar QR Code para cada link
- [ ] Customizar QR Code (cores, logo)
- [ ] Download PNG/SVG
- [ ] Custo em BrotaCoins

### 10. Links Temporários
- [ ] Definir data de expiração
- [ ] Contador de cliques máximo
- [ ] Notificação quando expirar

### 11. A/B Testing
- [ ] Múltiplos destinos com pesos
- [ ] Dashboard de resultados
- [ ] Declarar vencedor automaticamente

### 12. Domínio Customizado
- [ ] Permitir uso de domínio próprio
- [ ] Configuração de DNS
- [ ] SSL automático

### 13. API Pública
- [ ] Endpoints REST para criar/gerenciar links
- [ ] API keys para autenticação
- [ ] Rate limiting
- [ ] Documentação (Swagger/OpenAPI)

---

## 🔧 Melhorias Técnicas

### 14. Performance
- [ ] Otimizar queries do Prisma (includes, selects)
- [ ] Adicionar índices no banco
- [ ] Cache com Redis (links populares)
- [ ] CDN para assets estáticos

### 15. Testes
- [ ] Testes unitários (Jest)
- [ ] Testes de integração (API routes)
- [ ] Testes E2E (Playwright/Cypress)
- [ ] CI/CD pipeline

### 16. Monitoramento
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring (Vercel Analytics)
- [ ] Logs estruturados
- [ ] Alertas para erros críticos

---

## 📝 Priorização

### ✅ Sprint 1 (Concluído)
- [x] Criação de URLs
- [x] Dashboard básico
- [x] Redirecionamento
- [x] Slugs inteligentes
- [x] Nuvem de tags

### 🔥 Sprint 2 (Próximo)
**Prioridade Alta:**
1. Excluir link
2. Alterar destino
3. Menu contextual na nuvem de tags

**Estimativa total:** 8-11 horas

### 📊 Sprint 3 (Seguinte)
**Prioridade Alta:**
4. Melhorar coleta de analytics
5. Dashboard de estatísticas

**Estimativa total:** 12-18 horas

### 🎨 Sprint 4
**Prioridade Média:**
- Melhorias de UX/UI
- Onboarding
- Perfil de usuário

### 🚀 Sprint 5
**Prioridade Baixa (Features Premium):**
- QR Codes
- A/B Testing
- Domínio customizado
- API pública

---

## 🎯 Métricas de Sucesso

### Sprint 2
- [ ] 100% dos usuários conseguem excluir links
- [ ] 100% dos usuários conseguem alterar destinos
- [ ] Menu contextual tem >50% de uso

### Sprint 3
- [ ] Analytics coletando 100% dos cliques
- [ ] Dashboard de stats carrega em <2s
- [ ] Usuários visualizam stats de pelo menos 1 link

---

## 📚 Recursos Necessários

### Bibliotecas a adicionar:
```bash
# Analytics & Gráficos
npm install recharts
npm install react-leaflet leaflet

# Exportação
npm install papaparse
npm install jspdf

# UI/UX
npm install framer-motion
npm install react-hot-toast

# Testes
npm install -D jest @testing-library/react
npm install -D playwright
```

### Serviços externos:
- API de Geolocalização (MaxMind, IPStack)
- Serviço de mapas (Mapbox, Google Maps)
- CDN (Cloudflare, Vercel)
- Error tracking (Sentry)

---

## 🤝 Contribuindo

Para trabalhar em uma feature:
1. Criar branch: `feature/nome-da-feature`
2. Implementar seguindo o planejamento acima
3. Testar localmente
4. Abrir PR com descrição detalhada
5. Code review
6. Merge para `main`

---

**Última atualização:** 06/11/2024  
**Próxima revisão:** Após Sprint 2
