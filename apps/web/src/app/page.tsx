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
          <div className="space-y-6">
            {/* URL Input Form */}
            <div>
              <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
                Cole sua URL aqui
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  id="url"
                  placeholder="https://exemplo.com/sua-url-muito-longa"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors">
                  Encurtar
                </button>
              </div>
            </div>

            {/* Example Result */}
            <div className="bg-green-50 rounded-lg p-4 border-2 border-dashed border-green-200">
              <p className="text-sm text-gray-600 mb-2">Exemplo de resultado:</p>
              <div className="flex items-center justify-between">
                <code className="text-lg font-mono text-green-700">
                  brota.la/na-festa-da-carol
                </code>
                <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                  Copiar
                </button>
              </div>
            </div>
          </div>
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
          <div className="inline-block bg-yellow-100 border-2 border-yellow-400 rounded-lg px-6 py-4">
            <p className="text-yellow-800 font-semibold">
              🚧 Em Desenvolvimento - MVP Coming Soon! 🚧
            </p>
            <p className="text-yellow-700 text-sm mt-2">
              Estamos construindo algo incrível. Acompanhe no GitHub!
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-gray-600">
          <p className="mb-2">
            Feito com 💚 para o público jovem brasileiro
          </p>
          <div className="flex justify-center gap-4 text-sm">
            <a href="#" className="hover:text-green-600">GitHub</a>
            <span>•</span>
            <a href="#" className="hover:text-green-600">Documentação</a>
            <span>•</span>
            <a href="#" className="hover:text-green-600">Roadmap</a>
          </div>
        </footer>
      </div>
    </div>
  )
}
