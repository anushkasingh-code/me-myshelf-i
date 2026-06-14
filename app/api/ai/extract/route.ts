import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { sessionId, reflectionBody, bookTitle } = await req.json()

  const prompt = `Extract 5-7 thematic concepts from this reading reflection about "${bookTitle}". Return ONLY a JSON array of lowercase strings (e.g. ["grief", "found family", "identity"]). No markdown, no explanation outside the JSON. Reflection: ${reflectionBody}`

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  )

  const data = await res.json()
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "[]"
  const clean = raw.replace(/```json|```/g, "").trim()

  let concepts: string[] = []
  try {
    concepts = JSON.parse(clean)
  } catch {
    concepts = ["reading", "reflection"]
  }

  const readingSession = await db.readingSession.findUnique({
    where: { id: sessionId },
    include: { book: true },
  })

  if (!readingSession) return NextResponse.json({ error: "Session not found" }, { status: 404 })

  const reflection = await db.reflection.create({
    data: {
      sessionId,
      userId: session.user.id,
      body: reflectionBody,
      toneSummary: concepts.slice(0, 3).join(", "),
    },
  })

  for (const label of concepts) {
    let concept = await db.concept.findFirst({
      where: { userId: session.user.id, label },
    })

    if (concept) {
      await db.concept.update({
        where: { id: concept.id },
        data: { frequency: { increment: 1 } },
      })
    } else {
      concept = await db.concept.create({
        data: { userId: session.user.id, label, frequency: 1 },
      })
    }

    await db.reflectionConcept.create({
      data: { reflectionId: reflection.id, conceptId: concept.id },
    })
  }

  return NextResponse.json({ reflectionId: reflection.id, concepts })
}