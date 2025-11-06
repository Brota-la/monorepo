"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface RedirectPageProps {
  destinationUrl: string
  slug: string
}

export default function RedirectPage({ destinationUrl, slug }: RedirectPageProps) {
  const [countdown, setCountdown] = useState(2)
  const router = useRouter()

  useEffect(() => {
    // Countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          // Redirect after countdown
          window.location.href = destinationUrl
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [destinationUrl])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full text-center">
        {/* Logo/Icon */}
        <div className="text-6xl mb-6 animate-bounce">🌱</div>
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Brota lá!
        </h1>
        
        {/* Slug display */}
        <div className="bg-purple-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-600 mb-1">Você clicou em:</p>
          <code className="text-lg font-mono text-purple-700 font-semibold">
            brota.la/{slug}
          </code>
        </div>
        
        {/* Countdown */}
        <div className="mb-6">
          <p className="text-gray-700 mb-3">
            Redirecionando em...
          </p>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 text-white rounded-full text-3xl font-bold">
            {countdown}
          </div>
        </div>
        
        {/* Destination preview */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <p className="text-xs text-gray-500 mb-1">Destino:</p>
          <p className="text-sm text-gray-700 truncate font-medium">
            {destinationUrl}
          </p>
        </div>
        
        {/* Skip button */}
        <button
          onClick={() => window.location.href = destinationUrl}
          className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold"
        >
          Ir agora →
        </button>
        
        {/* Info */}
        <p className="text-xs text-gray-500 mt-4">
          Este é um serviço do Brota.la - Encurtador de URLs inteligente
        </p>
      </div>
    </div>
  )
}
