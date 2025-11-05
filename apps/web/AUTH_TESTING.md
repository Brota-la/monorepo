# 🔐 Autenticação Implementada - Como Testar

## ✅ O que foi implementado

1. **NextAuth.js v5** configurado
2. **Login com Google** funcionando
3. **Sistema de BrotaCoins** integrado ao login
4. **Streak de login diário**
5. **Middleware de proteção** de rotas
6. **Dashboard básico** para usuários autenticados
7. **Página de login** com UI moderna

---

## 🚀 Como Testar

### 1. Verifique se o banco está rodando

```bash
# Ver status dos containers
docker ps

# Devem aparecer:
# - brota-postgres-dev
# - brota-redis-dev
```

### 2. Certifique-se de que o schema foi aplicado

```bash
npx prisma db push
```

### 3. Inicie a aplicação

```bash
npm run dev
```

### 4. Teste o fluxo completo

#### A. Acesse a Homepage
👉 http://localhost:3000

- ✅ Deve aparecer o botão "Entrar" no canto superior direito
- ✅ Design verde com gradiente
- ✅ Features cards visíveis

#### B. Clique em "Entrar"
👉 http://localhost:3000/login

- ✅ Página de login aparece
- ✅ Botão "Continuar com Google" visível
- ✅ Info sobre ganhar 100 coins

#### C. Faça Login com Google

1. Clique em "Continuar com Google"
2. Escolha sua conta Google
3. Autorize o app

**O que deve acontecer**:
- ✅ Redirecionamento automático para `/dashboard`
- ✅ Você recebe **100 BrotaCoins** (bônus de signup)
- ✅ Você recebe **+5 coins** (login diário)
- ✅ Seu **streak** começa em 1

#### D. Dashboard
👉 http://localhost:3000/dashboard

**Deve aparecer**:
- ✅ Sua foto e nome do Google
- ✅ Saldo de coins: **105** (100 signup + 5 login)
- ✅ Streak: **1 dia** 🔥
- ✅ Stats cards (URLs: 0, Cliques: 0)
- ✅ Formulário para criar URL
- ✅ Botão "Sair"

---

## 🧪 Testes Específicos

### Teste 1: Sistema de Coins Funciona?

```bash
# Abra Prisma Studio
make studio
# ou: npx prisma studio

# Vá para http://localhost:5555
# Clique em "User"
# Veja seu usuário criado
# Verifique: coins = 105, totalEarned = 105

# Clique em "CoinTransaction"
# Deve ter 2 transações:
# 1. "🎉 Bônus de boas-vindas!" (+100)
# 2. "Login diário (streak de 1 dias)" (+5)
```

### Teste 2: Proteção de Rotas Funciona?

```bash
# Saia do dashboard (clique em "Sair")
# Tente acessar diretamente:
# http://localhost:3000/dashboard
```

**Deve**:
- ❌ NÃO permitir acesso
- ✅ Redirecionar para /login
- ✅ Manter callbackUrl na URL

### Teste 3: Streak Diário Funciona?

**Dia 1** (hoje):
- Login → Ganha 5 coins, streak = 1

**Dia 2** (amanhã):
- Faça logout e login novamente
- Deve ganhar +5 coins
- Streak deve ir para 2

**Dia 4** (pulou o dia 3):
- Faça logout e login
- Streak reseta para 1
- Ainda ganha 5 coins

### Teste 4: Sessão Persiste?

```bash
# Feche o navegador completamente
# Abra novamente
# Acesse http://localhost:3000/dashboard
```

**Deve**:
- ✅ Continuar logado (sessão no banco de dados)
- ✅ Ver suas informações
- ✅ Não pedir login novamente

---

## 📊 Verificar no Banco

### Tabelas Criadas pelo NextAuth

```sql
-- Via Prisma Studio ou psql

-- Ver usuários
SELECT * FROM "User";

-- Ver sessões
SELECT * FROM "Session";

-- Ver contas OAuth
SELECT * FROM "Account";

-- Ver transações de coins
SELECT * FROM "CoinTransaction";
```

---

## 🐛 Problemas Comuns

### "Error: Google OAuth not configured"

**Solução**:
```bash
# Verifique se as variáveis estão no .env
cat .env | grep GOOGLE

# Deve aparecer:
# GOOGLE_CLIENT_ID="..."
# GOOGLE_CLIENT_SECRET="..."
```

### "Callback URL mismatch"

**Solução**:
1. Acesse Google Cloud Console
2. Credentials > Seu OAuth Client
3. Authorized redirect URIs deve ter:
   - `http://localhost:3000/api/auth/callback/google`

### "Database error" no login

**Solução**:
```bash
# Verifique se Prisma Client está atualizado
npx prisma generate

# Reaplique o schema
npx prisma db push

# Reinicie o servidor
# Ctrl+C
npm run dev
```

### Não redireciona após login

**Solução**:
```bash
# Limpe o cache do navegador
# Ou use aba anônima

# Verifique se NEXTAUTH_URL está correto no .env
cat .env | grep NEXTAUTH_URL

# Deve ser:
# NEXTAUTH_URL="http://localhost:3000"
```

---

## ✅ Checklist de Testes

- [ ] Homepage carrega com botão "Entrar"
- [ ] Página /login abre corretamente
- [ ] Botão Google funciona
- [ ] Redirecionamento para /dashboard após login
- [ ] Dashboard mostra informações corretas
- [ ] Saldo de coins aparece (105 na primeira vez)
- [ ] Streak aparece (1 dia)
- [ ] Foto e nome do Google aparecem
- [ ] Botão "Sair" funciona
- [ ] Após sair, /dashboard redireciona para /login
- [ ] Após login novamente, sessão persiste
- [ ] Prisma Studio mostra dados corretos

---

## 🎯 Próximo Passo

Se tudo funcionou:
✅ **Autenticação implementada com sucesso!**

**Agora vamos para**:
👉 **API de criação de URLs** (POST /api/urls/create)

Isso vai permitir que o formulário no dashboard funcione de verdade!

---

## 📚 Arquivos Criados

1. `src/lib/auth.ts` - Configuração NextAuth
2. `src/app/api/auth/[...nextauth]/route.ts` - API route
3. `src/app/login/page.tsx` - Página de login
4. `src/app/dashboard/page.tsx` - Dashboard
5. `src/middleware.ts` - Proteção de rotas
6. `src/components/providers.tsx` - SessionProvider
7. `src/app/layout.tsx` - Atualizado com Providers

---

**Autenticação pronta! Teste agora! 🚀🔐**
