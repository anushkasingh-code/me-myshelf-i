import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { sessionId, reflectionBody, bookTitle } = await req.json()

  // Step 1 — Synthesise a clean reflection paragraph from user's raw answers
  const synthesisPrompt = `You are helping a reader preserve their memory of a book they just finished: "${bookTitle}".

Below are their raw answers to reflection questions and a personal letter they wrote to the book. Your job is to synthesise these into ONE beautiful, personal paragraph (3-5 sentences) that captures the essence of how this book made them feel. 

Rules:
- Write in FIRST PERSON as if you are the reader ("I felt...", "This book made me...")
- Keep their actual words and phrases where possible — don't replace their voice with yours
- Focus on emotional truth, not plot summary
- Make it something they'd want to read again in a year
- No preamble, no explanation — just the paragraph itself

Their input:
${reflectionBody}`

  // Step 2 — Extract concepts
  const conceptsPrompt = `Extract 5-7 thematic concepts from this reading reflection about "${bookTitle}". 
Return ONLY a valid JSON array of lowercase strings. No markdown, no explanation.
Example: ["grief", "found family", "identity"]

Reflection: ${reflectionBody}`

  let synthesisedBody = reflectionBody
  let concepts: string[] = []

  try {
    // Run both Gemini calls in parallel
    const [synthesisRes, conceptsRes] = await Promise.all([
      fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: synthesisPrompt }] }],
            generationConfig: { temperature: 0.8, maxOutputTokens: 400 },
          }),
        }
      ),
      fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: conceptsPrompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 150 },
          }),
        }
      ),
    ])

    const synthesisData = await synthesisRes.json()
    const conceptsData = await conceptsRes.json()

    synthesisedBody =
      synthesisData.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? reflectionBody

    const rawConcepts = conceptsData.candidates?.[0]?.content?.parts?.[0]?.text ?? "[]"
    const cleanConcepts = rawConcepts.replace(/```json|```/g, "").trim()
    concepts = JSON.parse(cleanConcepts)
    if (!Array.isArray(concepts)) concepts = ["reading", "reflection"]
  } catch (err) {
    console.error("AI extract error:", err)
    concepts = ["reading", "reflection"]
  }

  // Save reflection with synthesised body
  const reflection = await db.reflection.create({
    data: {
      sessionId,
      userId: session.user.id,
      body: synthesisedBody,
      toneSummary: concepts.slice(0, 3).join(", "),
    },
  })

  // Save concepts
  for (const label of concepts) {
    if (!label?.trim()) continue
    let concept = await db.concept.findFirst({
      where: { userId: session.user.id, label: label.toLowerCase() },
    })
    if (concept) {
      await db.concept.update({
        where: { id: concept.id },
        data: { frequency: { increment: 1 } },
      })
    } else {
      concept = await db.concept.create({
        data: { userId: session.user.id, label: label.toLowerCase(), frequency: 1 },
      })
    }
    await db.reflectionConcept.create({
      data: { reflectionId: reflection.id, conceptId: concept.id },
    })
  }

  // Generate read receipt narrative
  const readingSession = await db.readingSession.findUnique({
    where: { id: sessionId },
    include: { book: true },
  })

  if (readingSession) {
    const wrappedPrompt = `You are writing a personal "read receipt" for a reader who just finished "${readingSession.book.title}" by ${readingSession.book.author}.

Their hangover rating: ${readingSession.hangoverRating}/5
Their reflection: ${synthesisedBody}
Key themes they connected with: ${concepts.join(", ")}

Write a read receipt in this format — a single punchy headline (under 10 words, no quotes) that captures how they experienced this book. Think Spotify Wrapped energy but for books. Something like "you read this like it was oxygen" or "this one rewired something in you".

Return ONLY the headline. No explanation, no quotes around it.`

    try {
      const wrappedRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: wrappedPrompt }] }],
            generationConfig: { temperature: 0.9, maxOutputTokens: 50 },
          }),
        }
      )
      const wrappedData = await wrappedRes.json()
      const narrative =
        wrappedData.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ??
        "this book left a mark on you"

      await db.bookWrapped.create({
        data: {
          sessionId,
          narrative,
          topConcepts: concepts.slice(0, 5).join(", "),
          totalMinutes: readingSession.finishedAt && readingSession.startedAt
            ? Math.round(
                (new Date(readingSession.finishedAt).getTime() -
                  new Date(readingSession.startedAt).getTime()) /
                  60000
              )
            : null,
        },
      })
    } catch (err) {
      console.error("Wrapped generation error:", err)
    }
  }

  return NextResponse.json({ reflectionId: reflection.id, concepts })
}