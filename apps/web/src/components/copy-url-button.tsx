"use client"

import { useState } from "react"

interface CopyUrlButtonProps {
  slug: string
}

export default function CopyUrlButton({ slug }: CopyUrlButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const shortUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/${slug}`
    navigator.clipboard.writeText(shortUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="text-sm text-purple-600 hover:text-purple-700 font-medium transition-colors"
    >
      {copied ? "✓ Copiado!" : "Copiar"}
    </button>
  )
}
