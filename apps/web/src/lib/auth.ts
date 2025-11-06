import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "./prisma"
import { Adapter } from "next-auth/adapters"

export const authOptions: Parameters<typeof NextAuth>[0] = {
  adapter: PrismaAdapter(prisma) as Adapter,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      // Award 100 coins to new users on first login
      if (account && user.email) {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email },
        })

        if (!existingUser) {
          // New user - coins will be set to 100 by default (schema default)
          console.log(`New user signed up: ${user.email}`)
        }
      }
      return true
    },
    async redirect({ url, baseUrl }) {
      // After successful login, redirect to dashboard
      if (url === baseUrl || url.startsWith(baseUrl + "/api/auth")) {
        return `${baseUrl}/dashboard`
      }
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`
      // Allows callback URLs on the same origin
      if (new URL(url).origin === baseUrl) return url
      return baseUrl
    },
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id
        // Fetch and include user coins in session
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { coins: true },
        })
        if (dbUser) {
          ;(session.user as any).coins = dbUser.coins
        }
      }
      return session
    },
  },
  session: {
    strategy: "database",
  },
  debug: process.env.NODE_ENV === "development",
}

export const { auth } = NextAuth(authOptions)
