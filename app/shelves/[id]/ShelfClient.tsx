"use client"
import { useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import toast from "react-hot-toast"
import { SleepingCat, PlantPot } from "@/components/ui/BlackCat"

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
  { bg: "#4A2C1C", text: "#D4B8A8" },
  { bg: "#2C4A1C", text: "#B8D4A8" },
]

const hangoverLabels: Record<number, string> = {
  1: "moved on fine",
  2: "lingered a little",
  3: "still thinking about it",
  4: "can't stop thinking about it",
  5: "completely wrecked",
}

const BOOKS_PER_SHELF = 6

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

  // Split books into floors of BOOKS_PER_SHELF
  const floors: Book[][] = []
  for (let i = 0; i < books.length; i += BOOKS_PER_SHELF) {
    floors.push(books.slice(i, i + BOOKS_PER_SHELF))
  }
  if (floors.length === 0) floors.push([])

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-10">
        <Link href="/shelves" className="text-xs mb-4 block"
          style={{ color: "#8C8070" }}>
          ← your shelves
        </Link>
        <h1 style={{
          fontFamily: '"Dancing Script", cursive',
          fontSize: "44px",
          fontWeight: 700,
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
          {floors.length > 1 ? ` · ${floors.length} shelves` : ""}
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
          {/* Multi-floor bookshelf */}
          <div className="flex flex-col gap-0 mb-6"
            style={{
              background: "#F5ECD8",
              border: "1px solid #D6CBB8",
              borderRadius: "16px",
              overflow: "hidden",
              padding: "20px 20px 0 20px",
            }}>
            {floors.map((floorBooks, floorIndex) => (
              <div key={floorIndex}>
                {/* Books row */}
                <div className="flex items-end gap-1 pb-0 flex-wrap">
                  {floorBooks.map((book, i) => {
                    const globalI = floorIndex * BOOKS_PER_SHELF + i
                    const spine = spineGradients[globalI % spineGradients.length]
                    const isSelected = selected?.id === book.id
                    const spineWidth = Math.max(36, Math.min(56, 36 + book.title.length * 0.5))
                    const spineHeight = 130 + (globalI % 4) * 18

                    return (
                      <button
                        key={book.id}
                        onClick={() => setSelected(isSelected ? null : book)}
                        className="relative flex flex-col items-center justify-end transition-all duration-200 group"
                        style={{
                          width: `${spineWidth}px`,
                          height: "200px",
                          transform: isSelected ? "translateY(-10px)" : "translateY(0)",
                        }}>
                        <div
                          className="w-full rounded-t-sm flex flex-col items-center justify-center overflow-hidden"
                          style={{
                            height: `${spineHeight}px`,
                            background: spine.bg,
                            borderLeft: `2px solid rgba(255,255,255,0.1)`,
                            borderRight: `1px solid rgba(0,0,0,0.25)`,
                            borderTop: `1px solid rgba(255,255,255,0.08)`,
                            boxShadow: isSelected
                              ? "0 -4px 16px rgba(0,0,0,0.3)"
                              : "1px 0 4px rgba(0,0,0,0.15)",
                          }}>
                          <div style={{
                            writingMode: "vertical-rl",
                            textOrientation: "mixed",
                            transform: "rotate(180deg)",
                            padding: "10px 4px",
                            fontSize: "10px",
                            fontFamily: '"Playfair Display", serif',
                            color: spine.text,
                            fontWeight: 600,
                            lineHeight: 1.3,
                            letterSpacing: "0.04em",
                            overflow: "hidden",
                            maxHeight: `${spineHeight - 20}px`,
                          }}>
                            {book.title}
                          </div>
                        </div>
                        {/* Hover overlay */}
                        <div className="absolute inset-0 rounded-t-sm opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ background: "rgba(255,255,255,0.07)" }} />
                      </button>
                    )
                  })}
                </div>

                {/* Shelf plank */}
                <div className="w-full"
                  style={{
                    height: "18px",
                    background: "linear-gradient(180deg, #8B6914 0%, #6B4F0F 50%, #5A4010 100%)",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.18)",
                    marginBottom: floorIndex < floors.length - 1 ? "24px" : "0",
                  }} />

                {/* Shelf shadow */}
                {floorIndex < floors.length - 1 && (
                  <div style={{
                    height: "8px",
                    background: "linear-gradient(180deg, rgba(0,0,0,0.15), transparent)",
                    marginBottom: "4px",
                  }} />
                )}
              </div>
            ))}

            {/* Bottom padding with cat and plant */}
            <div className="flex items-end justify-between px-4 pb-3 pt-2">
              <div className="flex items-end gap-3">
                <PlantPot className="w-8 h-10 opacity-90" />
                <SleepingCat className="w-20 h-8 opacity-85" />
              </div>
              <p className="text-[10px] italic pb-1" style={{ color: "#A89880" }}>
                click a spine to peek inside
              </p>
            </div>
          </div>

          {/* Book detail popup */}
          {selected && (
            <div className="rounded-2xl p-5 relative mb-4"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
              <button onClick={() => setSelected(null)}
                className="absolute top-4 right-4"
                style={{ color: "#A89880" }}>
                <X size={16} />
              </button>

              <div className="flex gap-4">
                {selected.coverUrl ? (
                  <img src={selected.coverUrl} alt={selected.title}
                    className="w-16 h-24 rounded-lg object-cover shadow-md shrink-0" />
                ) : (
                  <div className="w-16 h-24 rounded-lg shrink-0 flex items-center justify-center text-xl font-bold text-white shadow-md"
                    style={{
                      background: spineGradients[
                        books.findIndex((b) => b.id === selected.id) % spineGradients.length
                      ].bg,
                    }}>
                    {selected.title[0]}
                  </div>
                )}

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
                        style={{ background: "rgba(196,134,58,0.12)", color: "#C4863A" }}>
                        hangover {selected.hangoverRating}/5
                      </span>
                      <span className="text-[10px] italic" style={{ color: "#A89880" }}>
                        {hangoverLabels[selected.hangoverRating]}
                      </span>
                    </div>
                  )}

                  {selected.reflection?.concepts && selected.reflection.concepts.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {selected.reflection.concepts.map((c) => (
                        <span key={c} className="text-[10px] px-1.5 py-0.5 rounded-full"
                          style={{ background: "rgba(107,124,71,0.1)", color: "#6B7C47" }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {selected.reflection && (
                <div className="mt-4 pt-4" style={{ borderTop: "1px solid #E2D9CC" }}>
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