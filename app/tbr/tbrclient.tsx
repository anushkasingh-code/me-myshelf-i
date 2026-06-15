"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

type ShelfBook = {
  id: string
  book: {
    id: string
    title: string
    author: string
    coverUrl: string | null
  }
}

const gradients = [
  "linear-gradient(135deg, #2D4A3E, #4A7C6F)",
  "linear-gradient(135deg, #2C1A3A, #54306E)",
  "linear-gradient(135deg, #1A2C44, #2E507C)",
  "linear-gradient(135deg, #4A3B28, #7C6244)",
  "linear-gradient(135deg, #3A1C2C, #683050)",
]

export default function TbrClient({ shelfBooks }: { shelfBooks: ShelfBook[] }) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [books, setBooks] = useState(shelfBooks)

  async function startReading(bookId: string, shelfBookId: string) {
    setLoading(bookId)
    await fetch("/api/sessions/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId }),
    })
    await fetch("/api/tbr/remove", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shelfBookId }),
    })
    router.push("/dashboard")
    router.refresh()
  }

  async function removeFromTbr(shelfBookId: string) {
    setLoading(shelfBookId)
    await fetch("/api/tbr/remove", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shelfBookId }),
    })
    setBooks((prev) => prev.filter((b) => b.id !== shelfBookId))
    setLoading(null)
  }

  if (books.length === 0) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold mb-2"
          style={{ color: "#2C2416" }}>
          tbr pile
        </h1>
        <div className="mt-20 text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>
            your pile is empty
          </p>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
            find something that calls to you
          </p>
          <Link href="/search"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "#2C2416", color: "#F2EBE0" }}>
            find a book
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1"
          style={{ color: "#2C2416" }}>
          tbr pile
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {books.length} book{books.length !== 1 ? "s" : ""} waiting
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {books.map((sb, i) => (
          <div key={sb.id}
            className="flex gap-4 p-4 rounded-2xl transition-all"
            style={{
              background: "#FBF7F2",
              border: "1px solid #E2D9CC",
              transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)`,
            }}>
            {sb.book.coverUrl ? (
              <img src={sb.book.coverUrl} alt={sb.book.title}
                className="w-12 h-16 rounded-lg object-cover shadow-sm shrink-0" />
            ) : (
              <div className="w-12 h-16 rounded-lg shrink-0 flex items-center justify-center text-lg font-bold text-white shadow-sm"
                style={{ background: gradients[i % gradients.length] }}>
                {sb.book.title[0]}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="font-serif text-base font-semibold leading-tight mb-0.5"
                style={{ color: "#2C2416" }}>
                {sb.book.title}
              </div>
              <div className="text-xs" style={{ color: "#8C8070" }}>
                {sb.book.author}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 shrink-0 justify-center">
              <button
                onClick={() => startReading(sb.book.id, sb.id)}
                disabled={loading === sb.book.id}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{ background: "#2C2416", color: "#F2EBE0" }}>
                {loading === sb.book.id ? "starting..." : "start reading"}
              </button>
              <button
                onClick={() => removeFromTbr(sb.id)}
                disabled={loading === sb.id}
                className="px-3 py-1.5 rounded-lg text-xs font-medium"
                style={{
                  background: "transparent",
                  border: "1px solid #E2D9CC",
                  color: "#8C8070"
                }}>
                remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}