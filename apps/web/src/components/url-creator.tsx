"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"

// Helper function to format text as slug
function formatAsSlug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, '') // Remove hyphens from start and end
}

export default function UrlCreator() {
  const [url, setUrl] = useState("")
  const [customSlug, setCustomSlug] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<{
    shortUrl: string
    slug: string
  } | null>(null)
  const [copied, setCopied] = useState(false)
  const router = useRouter()
  const { data: session, status } = useSession()

  const isAuthenticated = status === "authenticated"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setResult(null)
    setLoading(true)

    try {
      const response = await fetch("/api/urls/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destinationUrl: url,
          // Only send customSlug if user is authenticated, format it before sending
          customSlug: isAuthenticated && customSlug ? formatAsSlug(customSlug) : undefined,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Erro ao criar URL")
      }

      setResult({
        shortUrl: data.url.shortUrl,
        slug: data.url.slug,
      })
      setUrl("")
      setCustomSlug("")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.shortUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit}>
        {/* URL Input */}
        <div className="mb-4">
          <label
            htmlFor="url"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Cole sua URL aqui
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://exemplo.com/sua-url-muito-longa"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
            disabled={loading}
          />
        </div>

        {/* Custom Slug (Only for authenticated users) */}
        {isAuthenticated && (
          <div className="mb-4">
            <label
              htmlFor="customSlug"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Brota lá.... (opcional)
            </label>
            <div className="flex items-center gap-2">
              <span className="text-gray-500"></span>
              <input
                type="text"
                id="customSlug"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="Na festa da Carol"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                disabled={loading}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Use apenas letras, números e hífens. Deixe em branco para gerar automaticamente.
            </p>
          </div>
        )}

        {/* Info for anonymous users */}
        {!isAuthenticated && status !== "loading" && (
          <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              💡 <strong>Faça login</strong> para usar slugs personalizados e ganhar BrotaCoins!
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !url}
          className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? "Encurtando..." : "Encurtar"}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* Success Result */}
      {result && (
        <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
          <p className="text-sm text-gray-600 mb-2 font-medium">
            ✨ URL criada com sucesso!
          </p>
          <div className="flex items-center justify-between bg-white rounded-lg p-4 mb-4">
            <code className="text-lg font-mono text-green-700 break-all">
              {result.shortUrl}
            </code>
            <button
              onClick={copyToClipboard}
              className="ml-4 px-4 py-2 text-sm text-green-600 hover:text-green-700 font-medium bg-green-100 rounded-lg hover:bg-green-200 transition-colors whitespace-nowrap"
            >
              {copied ? "✓ Copiado!" : "Copiar"}
            </button>
          </div>
          <div className="flex gap-2">
            {isAuthenticated && (
              <button
                onClick={() => router.push("/dashboard")}
                className="flex-1 px-4 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Ver no Dashboard
              </button>
            )}
            <button
              onClick={() => setResult(null)}
              className="flex-1 px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Criar Outro
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
