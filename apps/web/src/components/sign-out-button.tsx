"use client"

import { signOut } from "next-auth/react"

export default function SignOutButton() {
  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" })
  }

  return (
    <button
      onClick={handleSignOut}
      className="text-red-600 hover:text-red-700 font-medium transition-colors"
    >
      Vou nessa, valeu!
    </button>
  )
}
