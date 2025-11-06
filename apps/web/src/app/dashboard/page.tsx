import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import SignOutButton from "@/components/sign-out-button"
import UrlCard from "@/components/url-card"
import TagCloud from "@/components/tag-cloud"

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  // Fetch user data with URLs
  const user = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: {
      urls: {
        orderBy: { createdAt: "desc" },
        include: {
          clicks: true,
          destinations: {
            where: { isActive: true },
            take: 1,
            orderBy: { weight: "desc" },
          },
        },
      },
    },
  })

  if (!user) {
    redirect("/login")
  }

  // Calculate total clicks
  const totalClicks = user.urls.reduce((sum, url) => sum + url.clicks.length, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Opa, de boa? 👋
          </h1>
          <p className="text-xl text-gray-600">
            Bem vindo(a), <span className="font-semibold text-purple-600">{user.name || "User"}</span>!
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* BrotaCoins Card */}
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">Saldo de BrotaCoins</p>
                <p className="text-4xl font-bold mt-2">
                  {user.coins}
                </p>
              </div>
              <div className="text-5xl">🪙</div>
            </div>
          </div>

          {/* Total URLs Card */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">Links ativos</p>
                <p className="text-4xl font-bold mt-2">
                  {user.urls.length}
                </p>
              </div>
              <div className="text-5xl">🔗</div>
            </div>
          </div>

          {/* Total Clicks Card */}
          <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">Total de cliques</p>
                <p className="text-4xl font-bold mt-2">
                  {totalClicks}
                </p>
              </div>
              <div className="text-5xl">👆</div>
            </div>
          </div>
        </div>

        {/* Tag Cloud */}
        {user.urls.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Nuvem de Links 🌥️
            </h2>
            <TagCloud urls={user.urls} />
          </div>
        )}

        {/* URLs Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Meus Links 🌱
            </h2>
            <a
              href="/"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold shadow-md"
            >
              <span>+</span> Criar Novo Link
            </a>
          </div>

          {user.urls.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">🌱</div>
              <p className="text-xl text-gray-600 mb-6">
                Você ainda não criou nenhum link
              </p>
              <a
                href="/"
                className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
              >
                Crie seu primeiro link agora
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {user.urls.map((url) => (
                <UrlCard
                  key={url.id}
                  slug={url.slug}
                  destinationUrl={url.destinations[0]?.targetUrl || "N/A"}
                  clicks={url.clicks.length}
                  createdAt={url.createdAt}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600">
            Você entrou como: <span className="font-medium text-gray-900">{user.email}</span>
          </div>
          <SignOutButton />
        </div>
      </div>
    </div>
  )
}
