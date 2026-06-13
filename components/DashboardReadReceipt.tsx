"use client"
import { ReadingSession, Book } from "@prisma/client"

type ReadingSessionWithBook = ReadingSession & { book: Book }

export default function DashboardReadReceipt({ session }: { session: ReadingSessionWithBook }) {
  const hangoverLabel = {
    1: "light read",
    2: "bittersweet",
    3: "thinking about it",
    4: "deeply affected",
    5: "emotionally wrecked",
  }

  const daysAgo = session.finishedAt
    ? Math.floor(
        (new Date().getTime() - session.finishedAt.getTime()) / (1000 * 60 * 60 * 24)
      )
    : 0

  const totalMinutes = session.finishedAt
    ? Math.floor(
        (session.finishedAt.getTime() - session.startedAt.getTime()) / (1000 * 60)
      )
    : 0

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  const timeString =
    hours > 0 ? `${hours}h ${minutes}m` : minutes > 0 ? `${minutes}m` : "less than a minute"

  return (
    <div
      className="rounded-2xl p-5 mb-4 cursor-pointer relative overflow-hidden"
      style={{ background: "#2C2416", border: "1px solid #3D3020" }}
    >
      {/* decorative circles */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full"
        style={{ background: "rgba(196,134,58,0.12)" }}
      />
      <div
        className="absolute -bottom-6 -left-4 w-20 h-20 rounded-full"
        style={{ background: "rgba(107,124,71,0.1)" }}
      />

      <div className="relative">
        <div
          className="text-[10px] font-semibold tracking-widest uppercase mb-2"
          style={{ color: "#C4863A" }}
        >
          your read receipt is ready
        </div>
        <div
          className="font-serif text-lg font-semibold leading-snug mb-1"
          style={{ color: "#F2EBE0" }}
        >
          {session.book.title} — {hangoverLabel[session.hangoverRating as 1 | 2 | 3 | 4 | 5] || "how did it leave you?"}
        </div>
        <div className="text-xs mb-3" style={{ color: "rgba(242,235,224,0.5)" }}>
          finished {daysAgo > 0 ? `${daysAgo} day${daysAgo > 1 ? "s" : ""} ago` : "today"} · {timeString} total
        </div>
        <div className="flex gap-2 flex-wrap">
          <span
            className="text-[11px] px-2.5 py-1 rounded-full"
            style={{ background: "rgba(255,255,255,0.08)", color: "rgba(242,235,224,0.75)" }}
          >
            hangover level {session.hangoverRating}
          </span>
        </div>
      </div>
    </div>
  )
}
