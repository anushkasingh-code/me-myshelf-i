"use client"
import { useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"

type Book = {
  shelfBookId: string
  id: string
  title: string
  author: string
  coverUrl: string | null
  sessionId: string | null
  reflection: {
    body: string
    concepts: string[]
  } | null
  hangoverRating: number | null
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

const hangoverLabels: Record<number, string> = {
  1: "moved on fine",
  2: "lingered a little",
  3: "still thinking about it",
  4: "can't stop thinking about it",
  5: "completely wrecked",
}

export default function ShelfClient({
  shelfId,
  shelfName,
  moodTag,
  books,
}: {
  shelfId: string
  shelfName: string
  moodTag: string | null
  books: Book[]
}) {
  const [selected, setSelected] = useState<Book | null>(null)

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-10">
        <Link href="/shelves" className="text-xs mb-4 block"
          style={{ color: "#8C8070" }}>
          ← your shelves
        </Link>
        <h1 style={{
          fontFamily: '"Caveat", cursive',
          fontSize: "40px",
          fontWeight: 600,
          color: "#2C2416",
          lineHeight: 1.1,
        }}>
          {shelfName}
        </h1>
        {moodTag && (
          <p className="text-sm mt-1" style={{ color: "#8C8070" }}>{moodTag}</p>
        )}
        <p className="text-xs mt-1" style={{ color: "#A89880" }}>
          {books.length} book{books.length !== 1 ? "s" : ""}
        </p>
      </div>

      {books.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>
            this shelf is empty
          </p>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
            finish a book and add it from your read receipt
          </p>
          <Link href="/search"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "#2C2416", color: "#F2EBE0" }}>
            find a book
          </Link>
        </div>
      ) : (
        <>
          {/* Wooden shelf UI */}
          <div className="relative">
            {/* Books row */}
            <div className="flex items-end gap-1 px-4 pb-0 flex-wrap">
              {books.map((book, i) => {
                const spine = spineGradients[i % spineGradients.length]
                const isSelected = selected?.id === book.id
                const titleWords = book.title.split(" ")
                const spineWidth = Math.max(32, Math.min(52, 32 + titleWords.length * 3))

                return (
                  <button
                    key={book.id}
                    onClick={() => setSelected(isSelected ? null : book)}
                    className="relative flex flex-col items-center justify-end transition-all duration-200 group"
                    style={{
                      width: `${spineWidth}px`,
                      height: "180px",
                      transform: isSelected ? "translateY(-12px)" : "translateY(0)",
                    }}>
                    {/* Book spine */}
                    <div
                      className="w-full rounded-t-sm flex flex-col items-center justify-center overflow-hidden shadow-md"
                      style={{
                        height: `${140 + (i % 3) * 15}px`,
                        background: spine.bg,
                        borderLeft: `2px solid rgba(255,255,255,0.08)`,
                        borderRight: `1px solid rgba(0,0,0,0.3)`,
                      }}>
                      {/* Spine title — vertical text */}
                      <div
                        className="w-full flex items-center justify-center"
                        style={{
                          writingMode: "vertical-rl",
                          textOrientation: "mixed",
                          transform: "rotate(180deg)",
                          padding: "8px 4px",
                          fontSize: "9px",
                          fontFamily: '"Playfair Display", serif',
                          color: spine.text,
                          fontWeight: 600,
                          lineHeight: 1.2,
                          letterSpacing: "0.05em",
                          overflow: "hidden",
                          maxHeight: "130px",
                        }}>
                        {book.title}
                      </div>
                    </div>
                    {/* Hover glow */}
                    <div
                      className="absolute inset-0 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                    />
                  </button>
                )
              })}
            </div>

            {/* Shelf plank */}
            <div className="w-full rounded-sm shadow-lg"
              style={{
                height: "16px",
                background: "linear-gradient(180deg, #8B6914 0%, #6B4F0F 40%, #5A4010 100%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
              }} />
            {/* Shelf shadow */}
            <div className="w-full"
              style={{
                height: "8px",
                background: "linear-gradient(180deg, rgba(0,0,0,0.2), transparent)",
                borderRadius: "0 0 4px 4px",
              }} />
          </div>

          {/* Book detail popup */}
          {selected && (
            <div className="mt-6 rounded-2xl p-5 relative"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4"
                style={{ color: "#A89880" }}>
                <X size={16} />
              </button>

              <div className="flex gap-4">
                {/* Cover */}
                {selected.coverUrl ? (
                  <img src={selected.coverUrl} alt={selected.title}
                    className="w-16 h-24 rounded-lg object-cover shadow-md shrink-0" />
                ) : (
                  <div className="w-16 h-24 rounded-lg shrink-0 flex items-center justify-center text-xl font-bold text-white shadow-md"
                    style={{
                      background: spineGradients[
                        books.findIndex((b) => b.id === selected.id) %
                          spineGradients.length
                      ].bg,
                    }}>
                    {selected.title[0]}
                  </div>
                )}

                {/* Meta */}
                <div className="flex-1 min-w-0">
                  <div className="font-serif text-lg font-semibold leading-tight mb-0.5"
                    style={{ color: "#2C2416" }}>
                    {selected.title}
                  </div>
                  <div className="text-xs mb-2" style={{ color: "#8C8070" }}>
                    {selected.author}
                  </div>

                  {selected.hangoverRating && (
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                        style={{
                          background: "rgba(196,134,58,0.12)",
                          color: "#C4863A",
                        }}>
                        hangover {selected.hangoverRating}/5
                      </span>
                      <span className="text-[10px] italic"
                        style={{ color: "#A89880" }}>
                        {hangoverLabels[selected.hangoverRating]}
                      </span>
                    </div>
                  )}

                  {selected.reflection?.concepts &&
                    selected.reflection.concepts.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {selected.reflection.concepts.map((c) => (
                          <span key={c}
                            className="text-[10px] px-1.5 py-0.5 rounded-full"
                            style={{
                              background: "rgba(107,124,71,0.1)",
                              color: "#6B7C47",
                            }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                </div>
              </div>

              {/* Reflection */}
              {selected.reflection && (
                <div className="mt-4 pt-4"
                  style={{ borderTop: "1px solid #E2D9CC" }}>
                  <div className="text-[10px] font-semibold tracking-widest uppercase mb-2"
                    style={{ color: "#A89880" }}>
                    your reflection
                  </div>
                  <p className="text-sm leading-relaxed italic"
                    style={{
                      color: "#4A3728",
                      fontFamily: '"Playfair Display", serif',
                      fontSize: "14px",
                      lineHeight: "1.7",
                    }}>
                    "{selected.reflection.body}"
                  </p>
                </div>
              )}

              {/* View full receipt */}
              {selected.sessionId && (
                <div className="mt-4">
                  <Link href={`/receipt/${selected.sessionId}`}
                    className="text-xs font-medium"
                    style={{ color: "#6B7C47" }}>
                    view full read receipt →
                  </Link>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}