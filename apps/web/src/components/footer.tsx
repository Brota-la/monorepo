"use client"

import { useEffect, useState } from "react"

const FOOTER_PHRASES = [
  "Feito com 💚 pra quem tá sempre brotando por aí.",
  "Reduzindo links, aumentando a amizade 💚.",
  "🌱 Onde os links viram rolês.",
  "🌱 Menos link, mais convite.",
  "🌱 Brota lá e descomplica como num rolê entre amigos.",
  "🌱 O link que convida.",
  "Descomplicou? 🌱",
  "Só brota 💚",
]

export default function Footer() {
  const [phrase, setPhrase] = useState("")

  useEffect(() => {
    // Sorteia uma frase aleatória ao carregar
    const randomIndex = Math.floor(Math.random() * FOOTER_PHRASES.length)
    setPhrase(FOOTER_PHRASES[randomIndex])
  }, [])

  return (
    <footer className="mt-auto py-6 px-4 text-center text-sm text-gray-600">
      <p>{phrase}</p>
    </footer>
  )
}
