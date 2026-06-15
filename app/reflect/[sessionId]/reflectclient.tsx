"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

type Book = {
  id: string
  title: string
  author: string
  coverUrl: string | null
}

export default function ReflectClient({
  sessionId,
  book,
}: {
  sessionId: string
  book: Book
}) {
  const router = useRouter()
  const [step, setStep] = useState<"loading" | "questions" | "letter" | "saving">("loading")
  const [questions, setQuestions] = useState<string[]>([])
  const [answers, setAnswers] = useState<string[]>([])
  const [letter, setLetter] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch("/api/ai/reflect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId: book.id }),
        })
        if (!res.ok) throw new Error("Failed to fetch questions")
        const data = await res.json()
        const qs = data.questions ?? []
        setQuestions(qs)
        setAnswers(new Array(qs.length).fill(""))
        setStep("questions")
      } catch (err) {
        setQuestions(getDefaultQuestions())
        setAnswers(new Array(4).fill(""))
        setStep("questions")
      }
    }
    fetchQuestions()
  }, [book.id])

  async function handleSubmit() {
    setSubmitting(true)
    setStep("saving")
    try {
      const reflectionBody = [
        ...questions.map((q, i) => answers[i]?.trim() ? `${q}\n${answers[i]}` : "").filter(Boolean),
        letter.trim() ? `a letter to this book:\n${letter}` : "",
      ].filter(Boolean).join("\n\n")

      if (!reflectionBody.trim()) {
        setError("write at least one thought before saving")
        setStep("letter")
        setSubmitting(false)
        return
      }

      await fetch("/api/ai/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          reflectionBody,
          bookTitle: book.title,
        }),
      })

      router.push(`/receipt/${sessionId}`)
      router.refresh()
    } catch (err) {
      setError("something went wrong saving your reflection")
      setStep("letter")
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-xl pb-16">

      {/* Book header */}
      <div className="flex items-center gap-3 mb-10">
        {book.coverUrl ? (
          <img src={book.coverUrl} alt={book.title}
            className="w-12 h-16 rounded-lg object-cover shadow-sm shrink-0" />
        ) : (
          <div className="w-12 h-16 rounded-lg flex items-center justify-center text-lg font-bold text-white shadow-sm"
            style={{ background: "linear-gradient(135deg, #2D4A3E, #4A7C6F)" }}>
            {book.title[0]}
          </div>
        )}
        <div>
          <div className="font-serif text-lg font-semibold italic"
            style={{ color: "#2C2416" }}>
            {book.title}
          </div>
          <div className="text-xs" style={{ color: "#8C8070" }}>{book.author}</div>
        </div>
      </div>

      {/* Loading state */}
      {step === "loading" && (
        <div className="text-center py-16">
          <p className="text-sm" style={{ color: "#A89880" }}>
            preparing your questions...
          </p>
        </div>
      )}

      {/* Questions step */}
      {step === "questions" && (
        <div>
          <h1 className="font-serif text-2xl font-semibold mb-1"
            style={{ color: "#2C2416" }}>
            let's reflect
          </h1>
          <p className="text-sm mb-8" style={{ color: "#8C8070" }}>
            answer what feels right — skip what doesn't
          </p>

          <div className="flex flex-col gap-6">
            {questions.map((q, i) => (
              <div key={i}>
                <p className="text-sm font-medium mb-2"
                  style={{ color: "#2C2416" }}>
                  {q}
                </p>
                <textarea
                  value={answers[i]}
                  onChange={(e) => {
                    const updated = [...answers]
                    updated[i] = e.target.value
                    setAnswers(updated)
                  }}
                  rows={3}
                  placeholder="write whatever comes to mind..."
                  className="w-full p-3 rounded-xl text-sm resize-none outline-none transition-all"
                  style={{
                    background: "#FBF7F2",
                    border: "1px solid #E2D9CC",
                    color: "#2C2416",
                    fontFamily: "Inter, sans-serif",
                    lineHeight: "1.6",
                  }}
                />
              </div>
            ))}
          </div>

          <button
            onClick={() => setStep("letter")}
            className="w-full py-3 rounded-xl text-sm font-semibold mt-8"
            style={{ background: "#2C2416", color: "#F2EBE0" }}>
            continue →
          </button>
        </div>
      )}

      {/* Letter step */}
      {step === "letter" && (
        <div>
          <h1 className="font-serif text-2xl font-semibold mb-1"
            style={{ color: "#2C2416" }}>
            a letter to this book
          </h1>
          <p className="text-sm mb-2" style={{ color: "#8C8070" }}>
            optional — write whatever you'd say to it if you could
          </p>
          <p className="text-xs mb-6 italic" style={{ color: "#A89880" }}>
            dear {book.title},
          </p>

          <div className="relative">
            {/* Letter card background lines */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background: "repeating-linear-gradient(transparent, transparent 27px, #E2D9CC 28px)",
                backgroundSize: "100% 28px",
                backgroundPosition: "0 36px",
                borderRadius: "16px",
              }} />
            <textarea
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              rows={8}
              placeholder="I didn't expect to feel this way, but..."
              className="relative w-full p-5 pt-6 rounded-2xl text-sm resize-none outline-none"
              style={{
                background: "#FBF7F2",
                border: "1px solid #E2D9CC",
                color: "#2C2416",
                fontFamily: '"Playfair Display", serif',
                fontSize: "15px",
                lineHeight: "28px",
                zIndex: 1,
              }}
            />
          </div>

          <p className="text-xs mt-2 italic" style={{ color: "#A89880" }}>
            — {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </p>

          {error && (
            <p className="text-xs mt-3" style={{ color: "#C4863A" }}>{error}</p>
          )}

          <div className="flex gap-2 mt-6">
            <button
              onClick={() => setStep("questions")}
              className="px-4 py-3 rounded-xl text-sm font-medium"
              style={{
                background: "transparent",
                border: "1px solid #E2D9CC",
                color: "#8C8070",
              }}>
              ← back
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex-1 py-3 rounded-xl text-sm font-semibold"
              style={{ background: "#2C2416", color: "#F2EBE0" }}>
              {submitting ? "saving your reflection..." : "save reflection →"}
            </button>
          </div>
        </div>
      )}

      {/* Saving state */}
      {step === "saving" && (
        <div className="text-center py-16">
          <p className="text-sm" style={{ color: "#A89880" }}>
            saving your reflection...
          </p>
        </div>
      )}

    </div>
  )
}

function getDefaultQuestions(): string[] {
  return [
    "Which character stayed with you the most, and why?",
    "Was there a moment that made you pause and sit with it?",
    "Did anything in this book mirror something in your own life?",
    "What did this book make you think about that you weren't expecting?",
  ]
}