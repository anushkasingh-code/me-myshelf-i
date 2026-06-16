"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Check, Plus } from "lucide-react"

type Shelf = { id: string; name: string }

export default function AddToShelfButton({
  bookId,
  shelves,
  alreadyOnShelves,
}: {
  bookId: string
  shelves: Shelf[]
  alreadyOnShelves: string[]
}) {
  const router = useRouter()
  const [added, setAdded] = useState<string[]>(alreadyOnShelves)
  const [loading, setLoading] = useState<string | null>(null)

  async function addToShelf(shelfId: string) {
    setLoading(shelfId)
    await fetch("/api/shelves/addbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId, shelfId }),
    })
    setAdded((prev) => [...prev, shelfId])
    setLoading(null)
    router.refresh()
  }

  if (shelves.length === 0) {
    return (
      <div className="rounded-2xl p-5"
        style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
        <p className="text-sm font-medium mb-1" style={{ color: "#2C2416" }}>
          want to shelve this book?
        </p>
        <p className="text-xs mb-3" style={{ color: "#8C8070" }}>
          create a shelf first to organise your finished reads
        </p>
        <a href="/shelves"
          className="inline-block px-4 py-2 rounded-xl text-xs font-semibold"
          style={{ background: "#2C2416", color: "#F2EBE0" }}>
          create a shelf →
        </a>
      </div>
    )
  }

  return (
    <div className="rounded-2xl p-5"
      style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
      <p className="text-sm font-medium mb-1" style={{ color: "#2C2416" }}>
        add to a shelf
      </p>
      <p className="text-xs mb-4" style={{ color: "#8C8070" }}>
        only finished books live on shelves
      </p>
      <div className="flex flex-col gap-2">
        {shelves.map((shelf) => {
          const isAdded = added.includes(shelf.id)
          const isLoading = loading === shelf.id
          return (
            <button
              key={shelf.id}
              onClick={() => !isAdded && addToShelf(shelf.id)}
              disabled={isAdded || isLoading}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all"
              style={{
                background: isAdded
                  ? "rgba(107,124,71,0.1)"
                  : "rgba(44,36,22,0.04)",
                border: `1px solid ${isAdded ? "rgba(107,124,71,0.3)" : "#E2D9CC"}`,
                color: isAdded ? "#6B7C47" : "#2C2416",
                cursor: isAdded ? "default" : "pointer",
              }}>
              <span style={{
                fontFamily: '"Dancing Script", cursive',
                fontSize: "18px",
                fontWeight: 600,
              }}>
                {shelf.name}
              </span>
              {isAdded ? (
                <span className="flex items-center gap-1 text-xs font-medium"
                  style={{ color: "#6B7C47" }}>
                  <Check size={12} /> added
                </span>
              ) : isLoading ? (
                <span className="text-xs" style={{ color: "#A89880" }}>adding...</span>
              ) : (
                <Plus size={14} style={{ color: "#A89880" }} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}