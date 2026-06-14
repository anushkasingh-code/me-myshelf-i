import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { bookId } = await req.json()

  const book = await db.book.findUnique({ where: { id: bookId } })
  if (!book) return NextResponse.json({ error: "Book not found" }, { status: 404 })

  const recentSessions = await db.readingSession.findMany({
    where: { userId: session.user.id, status: "finished" },
    orderBy: { finishedAt: "desc" },
    take: 3,
    include: { book: true },
  })

  const history = recentSessions
    .filter((s) => s.book.id !== bookId)
    .map((s) => s.book.title)
    .join(", ")

  const prompt = `You are a thoughtful reading companion. The reader just finished "${book.title}" by ${book.author}.${history ? ` Their recent reads include: ${history}.` : ""} Generate 4 reflective questions to help them process this book. Focus on emotional resonance, ideas that might have stuck, and connections to their life. Make questions feel personal and literary, not like a book report. Return ONLY a JSON array of 4 strings, no markdown, no explanation.`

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

  try {
    const questions = JSON.parse(clean)
    return NextResponse.json({ questions })
  } catch {
    return NextResponse.json({ questions: [
      "what stayed with you most after finishing this book?",
      "was there a character or moment you couldn't stop thinking about?",
      "did this book change how you see something in your own life?",
      "what would you want to remember about this book a year from now?",
    ]})
  }
}