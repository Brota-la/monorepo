import { requireAuth } from "@/lib/auth-helpers"
import { signOut } from "@/lib/auth"

export default async function DashboardPage() {
  const session = await requireAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌱</span>
              <h1 className="text-2xl font-bold text-gray-900">
                Brota.la
              </h1>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-4">
              {/* Coins */}
              <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-lg border border-yellow-200">
                <span className="text-2xl">💰</span>
                <div>
                  <p className="text-xs text-gray-600">BrotaCoins</p>
                  <p className="text-lg font-bold text-yellow-700">
                    {session.user.coins}
                  </p>
                </div>
              </div>

              {/* User Menu */}
              <div className="flex items-center gap-3">
                {session.user.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <div>
                  <p className="font-medium text-gray-900">
                    {session.user.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    Streak: {session.user.streak} dias 🔥
                  </p>
                </div>
                
                <form
                  action={async () => {
                    "use server"
                    await signOut()
                  }}
                >
                  <button
                    type="submit"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Sair
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 mb-8 text-white">
          <h2 className="text-3xl font-bold mb-2">
            Olá, {session.user.name?.split(' ')[0]}! 👋
          </h2>
          <p className="text-green-100 mb-4">
            Bem-vindo ao seu dashboard. Aqui você gerencia todas as suas URLs curtas.
          </p>
          {session.user.streak === 1 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="font-semibold">
                🎉 Você ganhou 5 coins pelo login de hoje!
              </p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">URLs Ativas</h3>
              <span className="text-3xl">🔗</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">0</p>
            <p className="text-sm text-gray-600 mt-1">de 3 grátis</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Total de Cliques</h3>
              <span className="text-3xl">📊</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">0</p>
            <p className="text-sm text-gray-600 mt-1">últimos 30 dias</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Streak Atual</h3>
              <span className="text-3xl">🔥</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {session.user.streak}
            </p>
            <p className="text-sm text-gray-600 mt-1">dias consecutivos</p>
          </div>
        </div>

        {/* Create URL Section */}
        <div className="bg-white rounded-xl p-8 shadow-sm border mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Criar Nova URL
          </h3>
          <form className="space-y-4">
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
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                >
                  Encurtar
                </button>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              💡 Você ganha <strong>2 coins</strong> por cada URL criada!
            </p>
          </form>
        </div>

        {/* URLs List (Empty State) */}
        <div className="bg-white rounded-xl p-8 shadow-sm border">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Suas URLs
          </h3>
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔗</div>
            <p className="text-gray-600 mb-2">Nenhuma URL criada ainda</p>
            <p className="text-sm text-gray-500">
              Crie sua primeira URL curta acima para começar!
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
