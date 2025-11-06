import { prisma } from "@/lib/prisma"
import { trackClick } from "@/lib/analytics"
import { headers } from "next/headers"
import RedirectPage from "@/components/redirect-page"

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

interface PageProps {
  params: {
    slug: string
  }
}

export default async function RedirectPage({ params }: PageProps) {
  const { slug } = params

  try {
    // Find the URL by slug
    const url = await prisma.url.findUnique({
      where: { slug },
      include: {
        destinations: {
          where: { isActive: true },
          orderBy: { weight: "desc" },
        },
      },
    })

    // URL not found
    if (!url) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Link não encontrado
            </h1>
            <p className="text-gray-600 mb-6">
              Este link não existe ou foi removido.
            </p>
            <a
              href="/"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              Criar um novo link
            </a>
          </div>
        </div>
      )
    }

    // Check if URL is expired
    if (url.expiresAt && new Date(url.expiresAt) < new Date()) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
            <div className="text-6xl mb-4">⏰</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Link expirado
            </h1>
            <p className="text-gray-600 mb-6">
              Este link expirou e não está mais disponível.
            </p>
            <a
              href="/"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              Criar um novo link
            </a>
          </div>
        </div>
      )
    }

    // Check if URL is active
    if (!url.isActive) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
            <div className="text-6xl mb-4">🚫</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Link desativado
            </h1>
            <p className="text-gray-600 mb-6">
              Este link foi desativado pelo proprietário.
            </p>
            <a
              href="/"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              Criar um novo link
            </a>
          </div>
        </div>
      )
    }

    // Get destination (for now, just use the first active destination)
    // TODO: Implement A/B testing logic with weight distribution
    const destination = url.destinations[0]

    if (!destination) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
            <div className="text-6xl mb-4">❌</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Erro de configuração
            </h1>
            <p className="text-gray-600 mb-6">
              Este link não tem um destino configurado.
            </p>
            <a
              href="/"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              Voltar para o início
            </a>
          </div>
        </div>
      )
    }

    // Track the click asynchronously (don't await to avoid delaying redirect)
    const headersList = headers()
    const userAgent = headersList.get("user-agent") || ""
    const referer = headersList.get("referer") || ""
    const ip = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || ""

    // Fire and forget - track click in background
    trackClick(url.id, destination.id, {
      userAgent,
      referer,
      ip,
    }).catch((error) => {
      console.error("Error tracking click:", error)
    })

    // Show intermediate page with countdown before redirect
    return <RedirectPage destinationUrl={destination.targetUrl} slug={slug} />
  } catch (error) {
    // NEXT_REDIRECT is thrown by Next.js redirect() - don't catch it
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
      throw error
    }
    
    console.error("Error in redirect page:", error)
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Erro inesperado
          </h1>
          <p className="text-gray-600 mb-6">
            Ocorreu um erro ao processar este link.
          </p>
          <a
            href="/"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Voltar para o início
          </a>
        </div>
      </div>
    )
  }
}

// Generate metadata dynamically
export async function generateMetadata({ params }: PageProps) {
  return {
    title: `brota.la/${params.slug}`,
    description: "Redirecionando...",
  }
}
