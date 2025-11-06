import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Não autenticado" },
        { status: 401 }
      )
    }

    // Get all URLs for the user with click counts
    const urls = await prisma.url.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        destinations: {
          where: { isActive: true },
        },
        _count: {
          select: { clicks: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    // Transform data for frontend
    const urlsWithStats = urls.map((url) => ({
      id: url.id,
      slug: url.slug,
      shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/${url.slug}`,
      destinationUrl: url.destinations[0]?.targetUrl || "",
      clicks: url._count.clicks,
      createdAt: url.createdAt,
      expiresAt: url.expiresAt,
      isExpired: url.expiresAt ? new Date(url.expiresAt) < new Date() : false,
      isActive: url.isActive,
    }))

    return NextResponse.json({
      success: true,
      urls: urlsWithStats,
    })
  } catch (error) {
    console.error("Error listing URLs:", error)
    return NextResponse.json(
      { error: "Erro ao buscar URLs" },
      { status: 500 }
    )
  }
}
