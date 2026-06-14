"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

type Book = {
  id: string
  title: string
  author: string
  coverUrl: string | null
}

const hangoverLevels = [
  { value: 1, label: "moved on fine", emoji: "😌" },
  { value: 2, label: "lingered a little", emoji: "🌧️" },
  { value: 3, label: "still thinking about it", emoji: "💭" },
  { value: 4, label: "can't stop thinking about it", emoji: "🌊" },
  { value: 5, label: "completely wrecked", emoji: "💔" },
]

export default function ReflectClient({
  sessionId,
  book,
}: {
  sessionId: string
  book: Book
}) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [hangover, setHangover] = useState<number | null>(null)
  const [questions, setQuestions] = useState<string[]>([])
  const [answers, setAnswers] = useState<string[]>([])
  const [loadingQuestions, setLoadingQuestions] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function fetchQuestions() {
    setLoadingQuestions(true)
    const res = await fetch("/api/ai/reflect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId: book.id }),
    })
    const data = await res.json()
    setQuestions(data.questions ?? [])
    setAnswers(new Array(data.questions?.length ?? 4).fill(""))
    setLoadingQuestions(false)
  }

  async function handleHangoverSelect(value: number) {
    setHangover(value)
    await fetch("/api/sessions/finish", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, hangoverRating: value }),
    })
    setStep(2)
    fetchQuestions()
  }

  async function handleSubmit() {
    setSubmitting(true)
    const reflectionBody = questions
      .map((q, i) => `${q}\n${answers[i]}`)
      .join("\n\n")

    await fetch("/api/ai/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        reflectionBody,
        bookTitle: book.title,
      }),
    })

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="max-w-xl">
      <div className="flex items-center gap-3 mb-8">
        {book.coverUrl ? (
          <img src={book.coverUrl} alt={book.title}
            className="w-12 h-16 rounded-lg object-cover shadow-sm" />
        ) : (
          <div className="w-12 h-16 rounded-lg flex items-center justify-center text-lg font-bold text-white shadow-sm"
            style={{ background: "linear-gradient(135deg, #2D4A3E, #4A7C6F)" }}>
            {book.title[0]}
          </div>
        )}
        <div>
          <div className="font-serif text-lg font-semibold italic" style={{ color: "#2C2416" }}>
            {book.title}
          </div>
          <div className="text-xs" style={{ color: "#8C8070" }}>{book.author}</div>
        </div>
      </div>

      {step === 1 && (
        <div>
          <h1 className="font-serif text-2xl font-semibold mb-1" style={{ color: "#2C2416" }}>
            how did it leave you?
          </h1>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
            be honest — this is just for you
          </p>
          <div className="flex flex-col gap-2">
            {hangoverLevels.map((level) => (
              <button
                key={level.value}
                onClick={() => handleHangoverSelect(level.value)}
                className="flex items-center gap-3 p-4 rounded-xl text-left transition-all"
                style={{
                  background: hangover === level.value ? "#2C2416" : "#FBF7F2",
                  border: "1px solid #E2D9CC",
                  color: hangover === level.value ? "#F2EBE0" : "#2C2416",
                }}>
                <span className="text-xl">{level.emoji}</span>
                <span className="text-sm font-medium">{level.label}</span>
                <span className="ml-auto text-xs" style={{ color: hangover === level.value ? "#F2EBE0" : "#A89880" }}>
                  {level.value}/5
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h1 className="font-serif text-2xl font-semibold mb-1" style={{ color: "#2C2416" }}>
            let's reflect
          </h1>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
            answer what feels right — skip what doesn't
          </p>

          {loadingQuestions ? (
            <p className="text-sm" style={{ color: "#A89880" }}>
              preparing your questions...
            </p>
          ) : (
            <div className="flex flex-col gap-5">
              {questions.map((q, i) => (
                <div key={i}>
                  <p className="text-sm font-medium mb-2" style={{ color: "#2C2416" }}>{q}</p>
                  <textarea
                    value={answers[i]}
                    onChange={(e) => {
                      const updated = [...answers]
                      updated[i] = e.target.value
                      setAnswers(updated)
                    }}
                    rows={3}
                    placeholder="write whatever comes to mind..."
                    className="w-full p-3 rounded-xl text-sm resize-none outline-none"
                    style={{
                      background: "#FBF7F2",
                      border: "1px solid #E2D9CC",
                      color: "#2C2416",
                      fontFamily: "Inter, sans-serif",
                    }}
                  />
                </div>
              ))}

              <button
                onClick={handleSubmit}
                disabled={submitting || answers.every((a) => !a.trim())}
                className="w-full py-3 rounded-xl text-sm font-semibold mt-2"
                style={{ background: "#2C2416", color: "#F2EBE0" }}>
                {submitting ? "saving your reflection..." : "save reflection →"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}