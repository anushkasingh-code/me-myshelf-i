import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import AddToShelfButton from "./AddToShelfButton"

export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = await params
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const readingSession = await db.readingSession.findUnique({
    where: { id: sessionId },
    include: {
      book: true,
      wrapped: true,
      reflection: {
        include: { concepts: { include: { concept: true } } },
      },
    },
  })

  if (!readingSession || readingSession.userId !== session.user.id) {
    redirect("/dashboard")
  }

  // Fetch user's shelves for the add to shelf button
  const shelves = await db.shelf.findMany({
    where: { userId: session.user.id, NOT: { name: "tbr" } },
    select: { id: true, name: true },
    orderBy: { createdAt: "asc" },
  })

  // Check which shelves this book is already on
  const existingShelfBooks = await db.shelfBook.findMany({
    where: {
      bookId: readingSession.book.id,
      shelf: { userId: session.user.id, NOT: { name: "tbr" } },
    },
    select: { shelfId: true },
  })
  const alreadyOnShelves = existingShelfBooks.map((sb) => sb.shelfId)

  const wrapped = readingSession.wrapped
  const reflection = readingSession.reflection
  const concepts = reflection?.concepts.map((rc) => rc.concept.label) ?? []

  const hangoverLabels: Record<number, string> = {
    1: "moved on fine",
    2: "lingered a little",
    3: "still thinking about it",
    4: "can't stop thinking about it",
    5: "completely wrecked",
  }

  const totalHours = wrapped?.totalMinutes
    ? wrapped.totalMinutes >= 60
      ? `${Math.floor(wrapped.totalMinutes / 60)}h ${wrapped.totalMinutes % 60}m`
      : `${wrapped.totalMinutes}m`
    : null

  return (
    <div className="max-w-xl pb-16">
      <Link href="/dashboard" className="text-xs mb-6 block"
        style={{ color: "#8C8070" }}>
        ← back to home
      </Link>

      {/* Main receipt card */}
      <div className="rounded-2xl p-7 mb-4 relative overflow-hidden"
        style={{ background: "#2C2416" }}>
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full"
          style={{ background: "rgba(196,134,58,0.12)" }} />
        <div className="absolute -bottom-8 -left-6 w-28 h-28 rounded-full"
          style={{ background: "rgba(107,124,71,0.1)" }} />

        <div className="relative">
          <div className="text-[10px] font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#C4863A" }}>
            ✦ your read receipt
          </div>

          <div className="flex items-center gap-3 mb-6">
            {readingSession.book.coverUrl ? (
              <img src={readingSession.book.coverUrl}
                alt={readingSession.book.title}
                className="w-10 h-14 rounded object-cover shadow-sm shrink-0" />
            ) : (
              <div className="w-10 h-14 rounded shrink-0 flex items-center justify-center text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg, #2D4A3E, #4A7C6F)" }}>
                {readingSession.book.title[0]}
              </div>
            )}
            <div>
              <div className="font-serif text-sm italic"
                style={{ color: "rgba(242,235,224,0.6)" }}>
                {readingSession.book.title}
              </div>
              <div className="text-xs" style={{ color: "rgba(242,235,224,0.4)" }}>
                {readingSession.book.author}
              </div>
            </div>
          </div>

          <div className="font-serif text-2xl font-bold leading-snug mb-6"
            style={{ color: "#F2EBE0" }}>
            "{wrapped?.narrative ?? "this book left a mark on you"}"
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {totalHours && (
              <div className="rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="font-serif text-xl font-bold"
                  style={{ color: "#F2EBE0" }}>
                  {totalHours}
                </div>
                <div className="text-[10px] mt-0.5"
                  style={{ color: "rgba(242,235,224,0.5)" }}>
                  reading time
                </div>
              </div>
            )}
            {readingSession.hangoverRating && (
              <div className="rounded-xl p-3"
                style={{ background: "rgba(196,134,58,0.2)" }}>
                <div className="font-serif text-xl font-bold"
                  style={{ color: "#C4863A" }}>
                  {readingSession.hangoverRating}/5
                </div>
                <div className="text-[10px] mt-0.5"
                  style={{ color: "rgba(242,235,224,0.5)" }}>
                  hangover
                </div>
              </div>
            )}
            {readingSession.finishedAt && (
              <div className="rounded-xl p-3"
                style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="font-serif text-sm font-bold"
                  style={{ color: "#F2EBE0" }}>
                  {new Date(readingSession.finishedAt).toLocaleDateString("en-US", {
                    month: "short", year: "numeric",
                  })}
                </div>
                <div className="text-[10px] mt-0.5"
                  style={{ color: "rgba(242,235,224,0.5)" }}>
                  finished
                </div>
              </div>
            )}
          </div>

          {readingSession.hangoverRating && (
            <div className="text-xs italic mb-4"
              style={{ color: "rgba(242,235,224,0.5)" }}>
              {hangoverLabels[readingSession.hangoverRating]}
            </div>
          )}

          {concepts.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {concepts.map((c) => (
                <span key={c} className="text-[11px] px-2.5 py-1 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "rgba(242,235,224,0.7)",
                  }}>
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reflection card — shows only synthesised body */}
      {reflection && (
        <div className="rounded-2xl p-6 mb-4"
          style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
          <div className="text-[10px] font-semibold tracking-widest uppercase mb-3"
            style={{ color: "#A89880" }}>
            what you wrote
          </div>
          <p className="leading-relaxed italic"
            style={{
              color: "#4A3728",
              fontFamily: '"Playfair Display", serif',
              fontSize: "15px",
              lineHeight: "1.8",
            }}>
            "{reflection.body}"
          </p>
        </div>
      )}

      {/* Add to shelf */}
      <AddToShelfButton
        bookId={readingSession.book.id}
        shelves={shelves}
        alreadyOnShelves={alreadyOnShelves}
      />
    </div>
  )
}