"use client"

import { useState } from "react"

interface UrlCardProps {
  slug: string
  destinationUrl: string
  clicks: number
  createdAt: Date
}

export default function UrlCard({ slug, destinationUrl, clicks, createdAt }: UrlCardProps) {
  const [copied, setCopied] = useState(false)

  // Convert slug to readable text (replace hyphens with spaces)
  const readableSlug = slug.replace(/-/g, ' ')
  
  // Full URL for copying
  const fullUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/${slug}`

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleVisit = () => {
    window.open(`/${slug}`, '_blank')
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-l-4 border-purple-500">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Left side - Slug display */}
        <div className="flex-1">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">🌱</span>
            <div className="flex-1">
              <p className="text-lg font-semibold text-gray-900 mb-1">
                Brota lá <span className="text-purple-600">{readableSlug}</span>
              </p>
              <p className="text-sm text-gray-500 truncate max-w-md">
                → {destinationUrl}
              </p>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600 ml-11">
            <div className="flex items-center gap-1">
              <span>👆</span>
              <span className="font-medium">{clicks}</span>
              <span>{clicks === 1 ? 'clique' : 'cliques'}</span>
            </div>
            <div className="flex items-center gap-1">
              <span>📅</span>
              <span>{new Date(createdAt).toLocaleDateString('pt-BR')}</span>
            </div>
          </div>
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center gap-2 ml-11 md:ml-0">
          <button
            onClick={handleVisit}
            className="px-4 py-2 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors font-medium"
          >
            Visitar
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-2 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors font-medium min-w-[80px]"
          >
            {copied ? '✓ Copiado!' : 'Copiar'}
          </button>
        </div>
      </div>
    </div>
  )
}
