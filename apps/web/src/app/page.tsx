import UrlCreator from "@/components/url-creator"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-20">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="flex justify-end mb-4">
            <a
              href="/login"
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              Entrar
            </a>
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            🌱 Brota.la
          </h1>
          <p className="text-2xl text-gray-700 mb-2">
            Encurtador de URLs Inteligente
          </p>
          <p className="text-lg text-gray-600">
            Slugs em português • Analytics poderoso • BrotaCoins
          </p>
        </header>

        {/* Main Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8 mb-12">
          <UrlCreator />
        </div>

        {/* Features */}
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🇧🇷</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Slugs em Português
            </h3>
            <p className="text-gray-600">
              URLs legíveis que completam "brota lá...". Nada de códigos aleatórios!
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              BrotaCoins
            </h3>
            <p className="text-gray-600">
              Ganhe coins por usar o app. Gaste em features premium. Sem mensalidade!
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Analytics Completo
            </h3>
            <p className="text-gray-600">
              Veja de onde seus cliques vêm. Device, localização, horários e mais.
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="text-center">
          <div className="inline-block bg-blue-100 border-2 border-blue-400 rounded-lg px-6 py-4">
            <p className="text-blue-800 font-semibold">
              ✨ Sprint 1 Completo - Teste agora! ✨
            </p>
            <p className="text-blue-700 text-sm mt-2">
              Crie URLs, veja no dashboard e teste os redirecionamentos!
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-600">
          <p className="mb-2">
            Feito com 💚 para o público jovem brasileiro
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <a href="https://github.com/Brota-la/monorepo" className="hover:text-green-600">GitHub</a>
            <span>•</span>
            <a href="/dashboard" className="hover:text-green-600">Dashboard</a>
            <span>•</span>
            <a href="/login" className="hover:text-green-600">Login</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
