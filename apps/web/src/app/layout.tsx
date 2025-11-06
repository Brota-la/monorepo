import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import SessionProvider from '@/components/session-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Brota.la - Encurtador de URLs Inteligente',
  description: 'Encurte suas URLs com slugs em português. Gratuito, rápido e com analytics poderoso.',
  keywords: ['encurtador de url', 'url shortener', 'brota.la', 'links curtos', 'analytics'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
