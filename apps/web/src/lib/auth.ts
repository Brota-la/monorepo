import NextAuth, { DefaultSession } from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import GoogleProvider from "next-auth/providers/google"
import { prisma } from "@/lib/prisma"
import { COIN_EARNINGS } from "@/lib/coins"

// Extend session type
declare module "next-auth" {
  interface Session {
    user: {
      id: string
      coins: number
      streak: number
    } & DefaultSession["user"]
  }
}

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    // Apple e Facebook podem ser adicionados depois
    // AppleProvider({
    //   clientId: process.env.APPLE_ID!,
    //   clientSecret: process.env.APPLE_SECRET!,
    // }),
    // FacebookProvider({
    //   clientId: process.env.FACEBOOK_CLIENT_ID!,
    //   clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    // }),
  ],
  pages: {
    signIn: '/login',
    signOut: '/login',
    error: '/login',
  },
  callbacks: {
    async session({ session, user }) {
      // Adicionar informações extras do usuário na sessão
      if (session.user) {
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: {
            id: true,
            coins: true,
            streak: true,
            lastLogin: true,
          },
        })

        if (dbUser) {
          session.user.id = dbUser.id
          session.user.coins = dbUser.coins
          session.user.streak = dbUser.streak

          // Atualizar streak de login diário
          const today = new Date()
          today.setHours(0, 0, 0, 0)

          const lastLogin = dbUser.lastLogin
          let shouldUpdateStreak = false
          let newStreak = dbUser.streak

          if (!lastLogin) {
            // Primeiro login
            shouldUpdateStreak = true
            newStreak = 1
          } else {
            const lastLoginDate = new Date(lastLogin)
            lastLoginDate.setHours(0, 0, 0, 0)
            const daysDiff = Math.floor(
              (today.getTime() - lastLoginDate.getTime()) / (1000 * 60 * 60 * 24)
            )

            if (daysDiff === 1) {
              // Login no dia seguinte - aumenta streak
              shouldUpdateStreak = true
              newStreak = dbUser.streak + 1
            } else if (daysDiff > 1) {
              // Quebrou o streak - reseta
              shouldUpdateStreak = true
              newStreak = 1
            }
            // Se daysDiff === 0, já fez login hoje, não faz nada
          }

          // Atualizar streak e dar coins
          if (shouldUpdateStreak) {
            const dailyCoins = COIN_EARNINGS.DAILY_LOGIN

            await prisma.user.update({
              where: { id: dbUser.id },
              data: {
                streak: newStreak,
                lastLogin: new Date(),
                coins: { increment: dailyCoins },
                totalEarned: { increment: dailyCoins },
              },
            })

            // Registrar transação de coins
            await prisma.coinTransaction.create({
              data: {
                userId: dbUser.id,
                amount: dailyCoins,
                type: 'earned',
                description: `Login diário (streak de ${newStreak} dias)`,
              },
            })

            session.user.coins = dbUser.coins + dailyCoins
            session.user.streak = newStreak
          }
        }
      }

      return session
    },
    async signIn({ user, account, profile }) {
      // Verificar se é o primeiro login (signup)
      const existingUser = await prisma.user.findUnique({
        where: { email: user.email! },
      })

      // Se é novo usuário, dar bônus de signup
      if (!existingUser && account) {
        // O Prisma Adapter já criou o usuário com 100 coins (default no schema)
        // Apenas registrar a transação
        const newUser = await prisma.user.findUnique({
          where: { email: user.email! },
        })

        if (newUser) {
          await prisma.coinTransaction.create({
            data: {
              userId: newUser.id,
              amount: COIN_EARNINGS.SIGNUP_BONUS,
              type: 'earned',
              description: '🎉 Bônus de boas-vindas!',
            },
          })
        }
      }

      return true
    },
    async redirect({ url, baseUrl }) {
      // Se a URL já é absoluta e é do nosso domínio, usa ela
      if (url.startsWith(baseUrl)) return url
      // Se começa com /, assume que é relativa ao nosso domínio
      if (url.startsWith('/')) return `${baseUrl}${url}`
      // Senão, redireciona para o dashboard
      return `${baseUrl}/dashboard`
    },
  },
  session: {
    strategy: "database",
    maxAge: 30 * 24 * 60 * 60, // 30 dias
  },
})
