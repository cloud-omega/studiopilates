import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const accessToken = process.env.CHAVE_API_DO_INSTAGRAM

    if (!accessToken) {
      throw new Error("Instagram API key not found")
    }

    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=id,media_type,media_url,caption,permalink,timestamp&access_token=${accessToken}`,
      {
        next: { revalidate: 3600 }, // Cache por 1 hora
      },
    )

    if (!response.ok) {
      throw new Error("Failed to fetch Instagram posts")
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Instagram API Error:", error)
    return NextResponse.json({ error: "Failed to fetch Instagram posts" }, { status: 500 })
  }
}
