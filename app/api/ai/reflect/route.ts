import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { bookId } = await req.json()

  const book = await db.book.findUnique({ where: { id: bookId } })
  if (!book) return NextResponse.json({ questions: getDefaultQuestions() })

  const recentSessions = await db.readingSession.findMany({
    where: { userId: session.user.id, status: "finished" },
    orderBy: { finishedAt: "desc" },
    take: 4,
    include: { book: true },
  })

  const history = recentSessions
    .filter((s) => s.book.id !== bookId)
    .slice(0, 3)
    .map((s) => s.book.title)
    .join(", ")

  const prompt = `You are a warm, literary reading companion — not a teacher, not a therapist. A reader just finished "${book.title}" by ${book.author}.${history ? ` They recently read: ${history}.` : ""}

Generate exactly 4 reflection questions. Rules:
- Questions should feel like a thoughtful friend asking, not a book report
- Mix of: one about a specific scene or character, one about an idea or theme, one about how it connected to their life, one about what surprised them
- Keep questions short (under 15 words each)
- Do NOT ask "did you enjoy" or "would you recommend"
- Make them specific to THIS book's known themes if possible

Return ONLY a valid JSON array of 4 strings. No markdown, no explanation, no preamble. Example format:
["Question one?", "Question two?", "Question three?", "Question four?"]`

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300,
          },
        }),
      }
    )

    if (!res.ok) {
      console.error("Gemini API error:", await res.text())
      return NextResponse.json({ questions: getDefaultQuestions(book.title) })
    }

    const data = await res.json()
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? ""
    const clean = raw.replace(/```json|```/g, "").trim()

    const questions = JSON.parse(clean)
    if (!Array.isArray(questions) || questions.length === 0) {
      return NextResponse.json({ questions: getDefaultQuestions(book.title) })
    }

    return NextResponse.json({ questions: questions.slice(0, 4) })
  } catch (err) {
    console.error("Reflect API error:", err)
    return NextResponse.json({ questions: getDefaultQuestions(book.title) })
  }
}

function getDefaultQuestions(bookTitle?: string): string[] {
  return [
    "Which character stayed with you the most, and why?",
    "Was there a moment that made you pause and sit with it?",
    "Did anything in this book mirror something in your own life?",
    "What did this book make you think about that you weren't expecting?",
  ]
}