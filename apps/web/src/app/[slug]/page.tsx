import { notFound } from 'next/navigation'

interface PageProps {
  params: {
    slug: string
  }
}

export default function RedirectPage({ params }: PageProps) {
  const { slug } = params

  // TODO: Implementar redirecionamento real
  // Por enquanto, apenas mostra o slug
  
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">🌱</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Brota.la
        </h1>
        <p className="text-gray-600 mb-6">
          Redirecionamento será implementado em breve!
        </p>
        <div className="bg-gray-100 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 mb-1">Slug solicitado:</p>
          <code className="text-lg font-mono text-green-600">
            brota.la/{slug}
          </code>
        </div>
        <a 
          href="/"
          className="inline-block px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Voltar para Home
        </a>
      </div>
    </div>
  )
}

// Gerar metadata dinamicamente
export async function generateMetadata({ params }: PageProps) {
  return {
    title: `brota.la/${params.slug}`,
    description: 'Redirecionando...',
  }
}
