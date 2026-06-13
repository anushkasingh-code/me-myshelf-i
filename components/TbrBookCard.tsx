"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

type TbrBookCardProps = {
  shelfBookId: string
  book: any
}

export default function TbrBookCard({ shelfBookId, book }: TbrBookCardProps) {
  const router = useRouter()
  const [isStarting, setIsStarting] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  const handleStartReading = async () => {
    setIsStarting(true)
    try {
      // Start reading session
      const response = await fetch("/api/sessions/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId: book.id }),
      })
      if (!response.ok) throw new Error("Failed to start reading")

      // Remove from TBR shelf
      await fetch("/api/tbr/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shelfBookId }),
      })

      // Redirect to dashboard
      router.push("/dashboard")
    } catch (error) {
      console.error("Error:", error)
      setIsStarting(false)
    }
  }

  const handleRemove = async () => {
    setIsRemoving(true)
    try {
      const response = await fetch("/api/tbr/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shelfBookId }),
      })
      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error("Error:", error)
      setIsRemoving(false)
    }
  }

  return (
    <div
      className="rounded-2xl p-5 flex gap-4 transition-all hover:shadow-md"
      style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
    >
      {/* Cover */}
      <div className="relative shrink-0">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-16 h-24 rounded-lg shadow-md object-cover"
          />
        ) : (
          <div
            className="w-16 h-24 rounded-lg flex items-center justify-center text-2xl shadow-md font-bold"
            style={{ background: "linear-gradient(135deg, #6B7C47, #4A5C2F)", color: "white" }}
          >
            {book.title[0].toUpperCase()}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3
          className="font-serif text-lg font-semibold leading-tight mb-0.5 truncate"
          style={{ color: "#2C2416" }}
        >
          {book.title}
        </h3>
        <p className="text-sm mb-4" style={{ color: "#8C8070" }}>
          {book.author}
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleStartReading}
            disabled={isStarting}
            className="flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{ background: "#6B7C47", color: "#F2EBE0" }}
          >
            {isStarting ? "starting..." : "start reading"}
          </button>
          <button
            onClick={handleRemove}
            disabled={isRemoving}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: "transparent",
              color: "#C4863A",
              border: "1px solid #E2D9CC",
            }}
          >
            {isRemoving ? "removing..." : "remove"}
          </button>
        </div>
      </div>
    </div>
  )
}
