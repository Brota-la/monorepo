import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"

/**
 * Use this in Server Components to require authentication
 * Example:
 * 
 * const session = await requireAuth()
 */
export async function requireAuth() {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/login')
  }
  
  return session
}

/**
 * Use this to check if user is authenticated without redirecting
 */
export async function getSession() {
  return await auth()
}
