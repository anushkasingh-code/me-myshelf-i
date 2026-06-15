"use client"
import { useState } from "react"
import { ReadingSession, Book } from "@prisma/client"

type ReadingSessionWithBook = ReadingSession & { book: Book }

export default function DashboardReadingCard({ session }: { session: ReadingSessionWithBook }) {
  const [isUpdating, setIsUpdating] = useState(false)
  const [isFinishing, setIsFinishing] = useState(false)
  const [showProgressModal, setShowProgressModal] = useState(false)
  const [showHangoverModal, setShowHangoverModal] = useState(false)
  const [currentPage, setCurrentPage] = useState(session.currentPage || 0)
  const [totalPages, setTotalPages] = useState(session.totalPages || 100)
  const [hangoverRating, setHangoverRating] = useState(5)

  const progressPercent = totalPages > 0 ? Math.round((currentPage / totalPages) * 100) : 0

  const handleUpdateProgress = async () => {
    setIsUpdating(true)
    try {
      await fetch("/api/sessions/progress", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.id,
          currentPage,
          totalPages,
        }),
      })
      setShowProgressModal(false)
    } catch (error) {
      console.error("Error updating progress:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleMarkFinished = async () => {
    setIsFinishing(true)
    try {
      const res = await fetch("/api/sessions/finish", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.id,
          hangoverRating: parseInt(hangoverRating as any),
        }),
     })
     const data = await res.json()
     setShowHangoverModal(false)
     if (data.redirectTo) {
       window.location.href = data.redirectTo
     } else {
       window.location.href = `/reflect/${session.id}`
     }
    } catch (error) {
      console.error("Error marking finished:", error)
      window.location.href = `/reflect/${session.id}`
    } finally {
      setIsFinishing(false)
    }
  }

  return (
    <>
      <div
        className="rounded-2xl p-5 mb-4 flex gap-4"
        style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
      >
        {/* Book cover placeholder */}
        <div className="relative shrink-0">
          {session.book.coverUrl ? (
            <img
              src={session.book.coverUrl}
              alt={session.book.title}
              className="w-16 h-24 rounded-lg shadow-md object-cover"
            />
          ) : (
            <div
              className="w-16 h-24 rounded-lg flex items-center justify-center text-2xl shadow-md"
              style={{ background: "linear-gradient(135deg, #2D4A3E, #4A7C6F)" }}
            >
              B
            </div>
          )}
          {/* Bookmark ribbon */}
          <div
            className="absolute -top-1 right-3 w-2.5 rounded-b-sm shadow-sm"
            style={{
              background: "#C4863A",
              height: "36px",
              clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
            }}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div
            className="text-[10px] font-semibold tracking-widest uppercase mb-1"
            style={{ color: "#6B7C47" }}
          >
            currently reading
          </div>
          <div
            className="font-serif text-xl font-semibold leading-tight mb-0.5"
            style={{ color: "#2C2416" }}
          >
            {session.book.title}
          </div>
          <div className="text-sm mb-3" style={{ color: "#8C8070" }}>
            {session.book.author}
          </div>

          {/* Progress */}
          <div className="mb-3">
            <div className="flex justify-between text-[11px] mb-1.5" style={{ color: "#A89880" }}>
              <span>
                {session.currentPage && session.totalPages
                  ? `page ${session.currentPage} of ${session.totalPages}`
                  : "progress not set"}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div
              className="relative h-1 rounded-full overflow-hidden"
              style={{ background: "#E2D9CC" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%`, background: "#6B7C47" }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-2 h-3 rounded-sm"
                style={{
                  left: `${progressPercent}%`,
                  background: "#C4863A",
                  marginLeft: "-4px",
                  clipPath: "polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%)",
                }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowProgressModal(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{ background: "#2C2416", color: "#F2EBE0" }}
            >
              update progress
            </button>
            <button
              disabled
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: "transparent",
                color: "#A89880",
                border: "1px solid #E2D9CC",
                opacity: 0.5,
              }}
            >
              add note
            </button>
            <button
              onClick={() => setShowHangoverModal(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: "rgba(196,134,58,0.1)",
                color: "#C4863A",
                border: "1px solid rgba(196,134,58,0.2)",
              }}
            >
              mark finished
            </button>
          </div>
        </div>
      </div>

      {/* Progress Modal */}
      {showProgressModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
          onClick={() => setShowProgressModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-6 w-96 max-w-full mx-4"
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#FBF7F2" }}
          >
            <h2 className="font-serif text-xl font-semibold mb-4" style={{ color: "#2C2416" }}>
              update your progress
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: "#6B7C47" }}>
                  current page
                </label>
                <input
                  type="number"
                  value={currentPage}
                  onChange={(e) => setCurrentPage(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-lg border"
                  style={{
                    borderColor: "#E2D9CC",
                    background: "white",
                    color: "#2C2416",
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: "#6B7C47" }}>
                  total pages
                </label>
                <input
                  type="number"
                  value={totalPages}
                  onChange={(e) => setTotalPages(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-lg border"
                  style={{
                    borderColor: "#E2D9CC",
                    background: "white",
                    color: "#2C2416",
                  }}
                />
              </div>

              <div className="text-sm" style={{ color: "#A89880" }}>
                {Math.round((currentPage / totalPages) * 100)}% complete
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setShowProgressModal(false)}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold"
                style={{
                  background: "transparent",
                  color: "#6B5E4E",
                  border: "1px solid #E2D9CC",
                }}
              >
                cancel
              </button>
              <button
                onClick={handleUpdateProgress}
                disabled={isUpdating}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "#2C2416", color: "#F2EBE0" }}
              >
                {isUpdating ? "updating..." : "update"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hangover Modal */}
      {showHangoverModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
          onClick={() => setShowHangoverModal(false)}
        >
          <div
            className="bg-white rounded-2xl p-6 w-96 max-w-full mx-4"
            onClick={(e) => e.stopPropagation()}
            style={{ background: "#FBF7F2" }}
          >
            <h2 className="font-serif text-xl font-semibold mb-4" style={{ color: "#2C2416" }}>
              how did it leave you?
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3" style={{ color: "#6B7C47" }}>
                hangover level
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setHangoverRating(rating)}
                    className="flex-1 py-2 rounded-lg font-semibold transition-all"
                    style={{
                      background: hangoverRating === rating ? "#C4863A" : "#E2D9CC",
                      color: hangoverRating === rating ? "#F2EBE0" : "#8C8070",
                    }}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowHangoverModal(false)}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold"
                style={{
                  background: "transparent",
                  color: "#6B5E4E",
                  border: "1px solid #E2D9CC",
                }}
              >
                cancel
              </button>
              <button
                onClick={handleMarkFinished}
                disabled={isFinishing}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "#2C2416", color: "#F2EBE0" }}
              >
                {isFinishing ? "finishing..." : "mark finished"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
