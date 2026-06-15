"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { X } from "lucide-react"

type ShelfBook = {
  id: string
  book: {
    id: string
    title: string
    author: string
    coverUrl: string | null
    description: string | null
  }
}

const spineGradients = [
  { bg: "#2D4A3E", text: "#A8C4AA" },
  { bg: "#2C1A3A", text: "#C4A8D4" },
  { bg: "#1A2C44", text: "#A8B8D4" },
  { bg: "#4A3B28", text: "#D4C4A8" },
  { bg: "#3A1C2C", text: "#D4A8B8" },
  { bg: "#1C3A2C", text: "#A8D4B8" },
  { bg: "#3A2C1A", text: "#D4C0A8" },
  { bg: "#1C1C3A", text: "#A8A8D4" },
]

const messyOffsets = [
  { rotate: -2, x: 4 },
  { rotate: 1.5, x: -6 },
  { rotate: -1, x: 8 },
  { rotate: 2.5, x: -3 },
  { rotate: -0.5, x: 6 },
  { rotate: 1, x: -8 },
  { rotate: -2.5, x: 2 },
  { rotate: 0.5, x: -5 },
]

export default function TbrClient({ shelfBooks }: { shelfBooks: ShelfBook[] }) {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)
  const [books, setBooks] = useState(shelfBooks)
  const [selected, setSelected] = useState<ShelfBook | null>(null)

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
    if (selected?.id === shelfBookId) setSelected(null)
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
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-semibold mb-1"
          style={{ color: "#2C2416" }}>
          tbr pile
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {books.length} book{books.length !== 1 ? "s" : ""} waiting
        </p>
      </div>

      <div className="flex gap-8 items-start">
        {/* Messy vertical stack */}
        <div className="relative flex-shrink-0" style={{ width: "80px", height: `${books.length * 28 + 60}px` }}>
          {books.map((sb, i) => {
            const spine = spineGradients[i % spineGradients.length]
            const offset = messyOffsets[i % messyOffsets.length]
            const isSelected = selected?.id === sb.id
            const reverseI = books.length - 1 - i

            return (
              <button
                key={sb.id}
                onClick={() => setSelected(isSelected ? null : sb)}
                className="absolute transition-all duration-200"
                style={{
                  top: `${reverseI * 26}px`,
                  left: `${20 + offset.x}px`,
                  width: "44px",
                  height: "28px",
                  transform: `rotate(${offset.rotate}deg) ${isSelected ? "scale(1.05)" : "scale(1)"}`,
                  zIndex: isSelected ? 20 : reverseI,
                }}>
                <div
                  className="w-full h-full rounded-sm flex items-center justify-center overflow-hidden shadow-md"
                  style={{
                    background: spine.bg,
                    borderBottom: `2px solid rgba(0,0,0,0.2)`,
                    borderRight: `1px solid rgba(0,0,0,0.15)`,
                    borderLeft: `1px solid rgba(255,255,255,0.1)`,
                    outline: isSelected ? `2px solid ${spine.text}` : "none",
                  }}>
                  <span style={{
                    fontSize: "7px",
                    color: spine.text,
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 600,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    maxWidth: "38px",
                    display: "block",
                    textOverflow: "ellipsis",
                    padding: "0 3px",
                  }}>
                    {sb.book.title}
                  </span>
                </div>
              </button>
            )
          })}

          {/* Stack shadow at bottom */}
          <div className="absolute bottom-0 left-4 right-4 h-3 rounded-full"
            style={{
              background: "radial-gradient(ellipse, rgba(44,36,22,0.25), transparent)",
              filter: "blur(3px)",
            }} />
        </div>

        {/* Book detail panel — shows when a book is selected */}
        {selected ? (
          <div className="flex-1 rounded-2xl p-5 relative"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
            <button onClick={() => setSelected(null)}
              className="absolute top-4 right-4"
              style={{ color: "#A89880" }}>
              <X size={15} />
            </button>

            <div className="flex gap-3 mb-4">
              {selected.book.coverUrl ? (
                <img src={selected.book.coverUrl} alt={selected.book.title}
                  className="w-14 h-20 rounded-lg object-cover shadow-md shrink-0" />
              ) : (
                <div className="w-14 h-20 rounded-lg shrink-0 flex items-center justify-center text-lg font-bold text-white shadow-md"
                  style={{
                    background: spineGradients[
                      books.findIndex((b) => b.id === selected.id) % spineGradients.length
                    ].bg,
                  }}>
                  {selected.book.title[0]}
                </div>
              )}
              <div>
                <div className="font-serif text-base font-semibold leading-tight mb-0.5"
                  style={{ color: "#2C2416" }}>
                  {selected.book.title}
                </div>
                <div className="text-xs mb-2" style={{ color: "#8C8070" }}>
                  {selected.book.author}
                </div>
              </div>
            </div>

            {selected.book.description && (
              <p className="text-xs leading-relaxed mb-4 line-clamp-4"
                style={{ color: "#6B5E4E" }}>
                {selected.book.description}
              </p>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => startReading(selected.book.id, selected.id)}
                disabled={loading === selected.book.id}
                className="flex-1 py-2 rounded-lg text-xs font-semibold"
                style={{ background: "#2C2416", color: "#F2EBE0" }}>
                {loading === selected.book.id ? "starting..." : "start reading"}
              </button>
              <button
                onClick={() => removeFromTbr(selected.id)}
                disabled={loading === selected.id}
                className="px-3 py-2 rounded-lg text-xs font-medium"
                style={{
                  background: "transparent",
                  border: "1px solid #E2D9CC",
                  color: "#8C8070",
                }}>
                remove
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center py-12">
            <p className="text-sm italic text-center"
              style={{ color: "#A89880" }}>
              tap a book spine<br />to see what's waiting
            </p>
          </div>
        )}
      </div>
    </div>
  )
}