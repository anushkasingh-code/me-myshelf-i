"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { X } from "lucide-react"
import toast from "react-hot-toast";
import { PeekingCat } from "@/components/ui/BlackCat"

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

const spineColors = [
  { bg: "#8B6914", border: "#6B4F0F", text: "#F2EBE0" },
  { bg: "#6B4F2A", border: "#4A3018", text: "#F2EBE0" },
  { bg: "#7C5C3A", border: "#5A3E20", text: "#F2EBE0" },
  { bg: "#9C7A3A", border: "#7A5A20", text: "#2C2416" },
  { bg: "#5A4030", border: "#3A2818", text: "#F2EBE0" },
  { bg: "#8C7040", border: "#6A5028", text: "#2C2416" },
  { bg: "#6B5535", border: "#4A3820", text: "#F2EBE0" },
  { bg: "#A08040", border: "#7A6028", text: "#2C2416" },
]

const messyOffsets = [-6, 8, -3, 10, -8, 4, -5, 7, -2, 9]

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
    toast.success("enjoy the read")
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
    toast("removed from pile", { icon: "📤" })
    setBooks((prev) => prev.filter((b) => b.id !== shelfBookId))
    if (selected?.id === shelfBookId) setSelected(null)
    loading === shelfBookId && setLoading(null)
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
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1"
          style={{ color: "#2C2416" }}>
          tbr pile
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {books.length} book{books.length !== 1 ? "s" : ""} waiting to be read
        </p>
      </div>

      <div className="flex gap-10 items-start">

        {/* LEFT — messy vertical spine stack */}
        <div className="flex-shrink-0 flex flex-col items-start gap-0 relative"
          style={{ width: "160px" }}>

          {/* Instruction at top */}
          <p className="text-xs italic mb-4 text-center w-full"
            style={{ color: "#A89880" }}>
            tap a spine to peek inside
          </p>

          {/* Stacked spines */}
          <div className="relative w-full">
            {books.map((sb, i) => {
              const spine = spineColors[i % spineColors.length]
              const offsetX = messyOffsets[i % messyOffsets.length]
              const isSelected = selected?.id === sb.id
              const rotations = [-1.5, 0.8, -0.5, 1.2, -1, 0.5, -0.8, 1.5]
              const rotate = rotations[i % rotations.length]

              return (
                <button
                  key={sb.id}
                  onClick={() => setSelected(isSelected ? null : sb)}
                  className="relative flex items-center transition-all duration-200"
                  style={{
                    width: `${100 + Math.abs(offsetX)}px`,
                    height: "38px",
                    marginLeft: `${offsetX < 0 ? 0 : offsetX}px`,
                    marginBottom: "-2px",
                    transform: `rotate(${rotate}deg) ${isSelected ? "translateX(8px)" : ""}`,
                    zIndex: isSelected ? 20 : i,
                  }}>
                  <div
                    className="w-full h-full flex items-center px-3 overflow-hidden"
                    style={{
                      background: spine.bg,
                      borderTop: `1px solid rgba(255,255,255,0.12)`,
                      borderBottom: `2px solid ${spine.border}`,
                      borderLeft: `3px solid rgba(255,255,255,0.08)`,
                      borderRight: `1px solid rgba(0,0,0,0.2)`,
                      boxShadow: isSelected
                        ? `4px 0 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)`
                        : `2px 2px 6px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.08)`,
                    }}>
                    <span style={{
                      fontSize: "11px",
                      color: spine.text,
                      fontFamily: '"Playfair Display", serif',
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      letterSpacing: "0.02em",
                    }}>
                      {sb.book.title}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Shadow under pile */}
          <div className="mt-1 ml-2"
            style={{
              width: "120px",
              height: "6px",
              background: "radial-gradient(ellipse, rgba(44,36,22,0.3), transparent 70%)",
              filter: "blur(2px)",
            }} />
            
          {/* Peeking cat — FIXED: Wrapped styling to clear TypeScript red lines */}
          <div className="flex justify-center -mt-1">
            <div style={{ width: "100px", opacity: 0.9 }}>
              <PeekingCat />
            </div>
          </div>
        </div>

        {/* RIGHT — book detail panel */}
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
                  className="w-16 h-22 rounded-lg object-cover shadow-md shrink-0"
                  style={{ height: "88px" }} />
              ) : (
                <div className="w-16 rounded-lg shrink-0 flex items-center justify-center text-lg font-bold text-white shadow-md"
                  style={{
                    height: "88px",
                    background: spineColors[
                      books.findIndex((b) => b.id === selected.id) % spineColors.length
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
              <p className="text-xs leading-relaxed mb-4"
                style={{
                  color: "#6B5E4E",
                  display: "-webkit-box",
                  WebkitLineClamp: 4,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                } as any}>
                {selected.book.description}
              </p>
            )}

            {!selected.book.description && (
              <p className="text-xs italic mb-4" style={{ color: "#A89880" }}>
                no description available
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
          <div className="flex-1 flex items-start pt-8">
            <div className="rounded-2xl p-6 w-full"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
              <p className="font-serif text-base mb-1" style={{ color: "#2C2416" }}>
                {books.length} book{books.length !== 1 ? "s" : ""} in your pile
              </p>
              <p className="text-xs" style={{ color: "#8C8070" }}>
                tap any spine on the left to see what's inside
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}