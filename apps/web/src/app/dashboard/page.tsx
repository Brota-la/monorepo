import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import SignOutButton from "@/components/sign-out-button"
import CopyUrlButton from "@/components/copy-url-button"

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  // Fetch user data with URLs
  const user = await prisma.user.findUnique({
    where: { email: session.user.email! },
    include: {
      urls: {
        orderBy: { createdAt: "desc" },
        take: 10,
        include: {
          clicks: true,
          destinations: {
            where: { isActive: true },
            take: 1,
            orderBy: { weight: "desc" },
          },
        },
      },
    },
  })

  if (!user) {
    redirect("/login")
  }

  // Calculate total clicks
  const totalClicks = user.urls.reduce((sum, url) => sum + url.clicks.length, 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {user.name || "User"}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's your dashboard overview
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* BrotaCoins Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">BrotaCoins</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {user.coins}
                </p>
              </div>
              <div className="text-4xl">🪙</div>
            </div>
          </div>

          {/* Total URLs Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active URLs</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {user.urls.length}
                </p>
              </div>
              <div className="text-4xl">🔗</div>
            </div>
          </div>

          {/* Total Clicks Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Clicks</p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {totalClicks}
                </p>
              </div>
              <div className="text-4xl">👆</div>
            </div>
          </div>
        </div>

        {/* Recent URLs */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent URLs
            </h2>
          </div>
          <div className="p-6">
            {user.urls.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 mb-4">
                  You haven't created any URLs yet
                </p>
                <a
                  href="/"
                  className="inline-block bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
                >
                  Create Your First URL
                </a>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-600">
                        Slug
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">
                        Destination
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">
                        Clicks
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">
                        Created
                      </th>
                      <th className="text-left py-3 px-4 font-medium text-gray-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {user.urls.map((url) => (
                      <tr
                        key={url.id}
                        className="border-b border-gray-100 hover:bg-gray-50"
                      >
                        <td className="py-3 px-4">
                          <a
                            href={`/${url.slug}`}
                            className="text-purple-600 hover:underline font-medium"
                          >
                            {url.slug}
                          </a>
                        </td>
                        <td className="py-3 px-4 max-w-md truncate">
                          <span className="text-gray-600 text-sm">
                            {url.destinations[0]?.targetUrl || "N/A"}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-gray-900 font-medium">
                            {url.clicks.length}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-500">
                          {new Date(url.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <CopyUrlButton slug={url.slug} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* User Info & Logout */}
        <div className="mt-8 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Logged in as: <span className="font-medium">{user.email}</span>
          </div>
          <SignOutButton />
        </div>
      </div>
    </div>
  )
}
