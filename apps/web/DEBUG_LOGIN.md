# 🔍 Debug: Login não redireciona para Dashboard

## 🎯 O que está acontecendo

Pelos logs, vemos que:
1. ✅ Login com Google **funciona**
2. ✅ Usuário é **criado** no banco
3. ✅ Coins são **distribuídos** (100 + 5)
4. ✅ Transação é **registrada**
5. ❌ Mas redireciona para `/login?callbackUrl=%2Fdashboard` ao invés de `/dashboard`

## 🔧 Soluções

### Solução 1: Acesso Direto (Teste Rápido)

Após o login com Google, **acesse diretamente**:

```
http://localhost:3000/dashboard
```

Se funcionar, o problema é apenas de redirecionamento.

### Solução 2: Limpar Cache e Tentar Novamente

```bash
# 1. Pare o servidor
# Ctrl+C

# 2. Limpe cookies no navegador
# DevTools > Application > Cookies > Delete all for localhost

# 3. Limpe cache do Next.js
rm -rf .next

# 4. Reinicie
npm run dev

# 5. Tente login novamente
```

### Solução 3: Usar Aba Anônima

```bash
# 1. Abra aba anônima
# 2. Acesse http://localhost:3000
# 3. Faça login
```

### Solução 4: Verificar Estado Atual

Abra o Prisma Studio para ver se está tudo OK:

```bash
make studio
# ou: npx prisma studio
```

**Verifique**:
1. Tabela `User` - Seu usuário existe?
2. Coins = 105?
3. Streak = 1?
4. Tabela `Session` - Tem sessão ativa?
5. Tabela `CoinTransaction` - Tem 2 transações?

## 🎯 Teste Manual do Dashboard

Se você já está logado mas não consegue acessar o dashboard automaticamente:

### Método 1: URL Direta
```
http://localhost:3000/dashboard
```

### Método 2: Via Código (Console do Browser)

1. Abra DevTools (F12)
2. Console
3. Cole:

```javascript
window.location.href = '/dashboard'
```

## 🔍 Verificações

### 1. Cookie foi setado?

**DevTools > Application > Cookies > localhost:3000**

Deve ter:
- `next-auth.session-token` ou
- `__Secure-next-auth.session-token`

### 2. Sessão está ativa?

**Console do navegador:**
```javascript
fetch('/api/auth/session').then(r => r.json()).then(console.log)
```

Deve retornar:
```json
{
  "user": {
    "name": "Seu Nome",
    "email": "seu@email.com",
    "coins": 105,
    "streak": 1
  }
}
```

## ✅ Se o Dashboard Carregar

Se você conseguir acessar o dashboard (manualmente ou automaticamente):

**Você deve ver**:
- ✅ Seu nome e foto do Google
- ✅ **105 BrotaCoins** 💰
- ✅ **Streak: 1 dia** 🔥
- ✅ Stats cards (URLs: 0, Cliques: 0)
- ✅ Formulário para criar URL
- ✅ Botão "Sair"

## 🐛 Se Dashboard Não Carregar

### Erro: "Unauthorized" ou redireciona para /login

```bash
# Verifique se a sessão existe no banco
make studio

# Tabela Session deve ter uma entrada
# com seu userId
```

### Erro: Página em branco

```bash
# Veja os erros no console do navegador
# F12 > Console

# E no terminal do servidor
# Deve aparecer algum erro
```

### Erro: "Cannot read property 'coins'"

```bash
# O callback da sessão pode estar falhando
# Veja os logs no terminal

# Se ver erro de "undefined", 
# pode ser que o usuário não foi criado corretamente
```

## 🎯 Workaround Temporário

Se nada funcionar, adicione um redirecionamento forçado na página de login:

**src/app/login/page.tsx**

Adicione no `useEffect`:

```typescript
import { useEffect } from "react"
import { useSession } from "next-auth/react"

export default function LoginPage() {
  const { data: session } = useSession()
  
  useEffect(() => {
    if (session) {
      window.location.href = '/dashboard'
    }
  }, [session])
  
  // resto do código...
}
```

## 📊 Logs Esperados (Success)

Quando tudo funciona corretamente:

```
GET /api/auth/callback/google 302
GET /dashboard 200
```

**Não deve aparecer**:
```
GET /login?callbackUrl=%2Fdashboard
```

## 🚀 Próximos Passos

Se o dashboard carregar (mesmo que manualmente):

1. ✅ Login funcionou!
2. ✅ Coins foram dados!
3. ✅ Dashboard está funcionando!

**Próximo**:
👉 Implementar **API de Criação de URLs**

O problema de redirecionamento é menor e pode ser ajustado depois.

---

## 💡 Dica

Por enquanto, se precisar testar o dashboard:

```bash
# Faça login via /login
# Depois acesse manualmente:
http://localhost:3000/dashboard
```

Isso é suficiente para continuar o desenvolvimento! 🚀
