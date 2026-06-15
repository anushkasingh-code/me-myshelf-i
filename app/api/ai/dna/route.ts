import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { concepts, totalBooks, recentBooks } = await req.json()

  const topConcepts = concepts.slice(0, 8).map((c: any) => c.label).join(", ")
  const recentList = recentBooks.slice(0, 3).join(", ")

  const prompt = `You are writing a personal reading identity portrait for someone based on the themes that keep appearing across all the books they've finished.

Their top recurring themes: ${topConcepts}
Total books finished: ${totalBooks}
Recent books: ${recentList || "not available"}

Write 2-3 sentences that feel like a thoughtful friend describing who this person is as a reader — not what they read, but what it reveals about them. Be specific to their actual themes. Make it feel like a discovery, not a report. Warm, literary, a little poetic. First person ("you are someone who..." or "your reading tells us...").

No preamble. Just the 2-3 sentences.`

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.85, maxOutputTokens: 200 },
        }),
      }
    )
    const data = await res.json()
    const narrative = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? null
    return NextResponse.json({ narrative })
  } catch {
    return NextResponse.json({ narrative: null })
  }
}