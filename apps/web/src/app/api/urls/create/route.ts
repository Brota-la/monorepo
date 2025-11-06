import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { generateSmartSlug, validateCustomSlug } from "@/lib/slug-generator"
import { awardCoins } from "@/lib/coins"

// Force dynamic rendering for this route
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    const body = await request.json()
    
    const { destinationUrl, customSlug } = body

    // Validate destination URL
    if (!destinationUrl || typeof destinationUrl !== "string") {
      return NextResponse.json(
        { error: "URL de destino é obrigatória" },
        { status: 400 }
      )
    }

    // Validate URL format
    try {
      const url = new URL(destinationUrl)
      // Prevent dangerous protocols
      if (!["http:", "https:"].includes(url.protocol)) {
        return NextResponse.json(
          { error: "Apenas URLs HTTP/HTTPS são permitidas" },
          { status: 400 }
        )
      }
    } catch {
      return NextResponse.json(
        { error: "URL inválida" },
        { status: 400 }
      )
    }

    // Check if user is authenticated for custom slugs
    if (customSlug && !session?.user?.id) {
      return NextResponse.json(
        { error: "Faça login para usar slugs personalizados" },
        { status: 401 }
      )
    }

    // Validate custom slug if provided
    let finalSlug: string
    if (customSlug) {
      const validation = validateCustomSlug(customSlug)
      if (!validation.valid) {
        return NextResponse.json(
          { error: validation.error },
          { status: 400 }
        )
      }

      // Check if custom slug already exists
      const existing = await prisma.url.findUnique({
        where: { slug: customSlug.toLowerCase() },
      })

      if (existing) {
        return NextResponse.json(
          { error: "Este slug já está em uso" },
          { status: 409 }
        )
      }

      finalSlug = customSlug.toLowerCase()
    } else {
      // Generate smart slug
      finalSlug = await generateSmartSlug(destinationUrl)
      
      // Ensure uniqueness
      let attempts = 0
      while (attempts < 5) {
        const existing = await prisma.url.findUnique({
          where: { slug: finalSlug },
        })
        
        if (!existing) break
        
        finalSlug = await generateSmartSlug(destinationUrl)
        attempts++
      }
    }

    // Check URL limits for authenticated users
    if (session?.user?.id) {
      const userUrls = await prisma.url.count({
        where: {
          userId: session.user.id,
          expiresAt: {
            gt: new Date(),
          },
        },
      })

      // Free users: 3 URLs limit
      if (userUrls >= 3) {
        return NextResponse.json(
          { 
            error: "Você atingiu o limite de 3 URLs ativas. Use BrotaCoins para criar mais ou aguarde a expiração de uma URL existente.",
            limit: true 
          },
          { status: 403 }
        )
      }
    }

    // Calculate expiration date
    const expiresAt = new Date()
    if (session?.user?.id) {
      // Authenticated users: 6 months
      expiresAt.setMonth(expiresAt.getMonth() + 6)
    } else {
      // Anonymous users: 30 days
      expiresAt.setDate(expiresAt.getDate() + 30)
    }

    // Create URL with destination
    const url = await prisma.url.create({
      data: {
        slug: finalSlug,
        userId: session?.user?.id || null,
        expiresAt,
        destinations: {
          create: {
            targetUrl: destinationUrl,
            weight: 100, // 100% traffic to this destination
            isActive: true,
          },
        },
      },
      include: {
        destinations: true,
      },
    })

    // Award coins for creating URL (only for authenticated users)
    if (session?.user?.id) {
      await awardCoins(
        session.user.id,
        2,
        "earned",
        "Criar URL",
        url.id
      )
    }

    return NextResponse.json({
      success: true,
      url: {
        id: url.id,
        slug: url.slug,
        shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/${url.slug}`,
        destinationUrl,
        expiresAt: url.expiresAt,
        createdAt: url.createdAt,
      },
    })
  } catch (error) {
    console.error("Error creating URL:", error)
    return NextResponse.json(
      { error: "Erro ao criar URL encurtada" },
      { status: 500 }
    )
  }
}
