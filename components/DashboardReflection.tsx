"use client"
import { Reflection, ReadingSession, Book } from "@prisma/client"

type ReflectionWithRelations = Reflection & {
  session: ReadingSession & { book: Book }
}

type ConceptType = {
  id: string
  label: string
}

export default function DashboardReflection({
  reflection,
}: {
  reflection: ReflectionWithRelations & { concepts?: Array<{ concept: ConceptType }> }
}) {
  const finishedDate = reflection.session.finishedAt
    ? new Date(reflection.session.finishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : new Date(reflection.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short" })

  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
    >
      <div
        className="text-[10px] font-semibold tracking-widest uppercase mb-3"
        style={{ color: "#A89880" }}
      >
        most recent reflection
      </div>
      <div className="text-xs mb-2" style={{ color: "#A89880" }}>
        on{" "}
        <span className="font-serif text-sm" style={{ color: "#2C2416" }}>
          {reflection.session.book.title}
        </span>{" "}
        · finished {finishedDate}
      </div>
      <p
        className="text-sm leading-relaxed italic mb-3"
        style={{ color: "#4A3728", fontFamily: '"Crimson Pro", serif' }}
      >
        "{reflection.body}"
      </p>
      <div className="flex gap-1.5 flex-wrap">
        {reflection.concepts && reflection.concepts.length > 0 ? (
          reflection.concepts.map((rc) => (
            <span
              key={rc.concept.id}
              className="text-[10px] px-2 py-0.5 rounded-full font-medium"
              style={{ background: "rgba(107,124,71,0.12)", color: "#6B7C47" }}
            >
              {rc.concept.label}
            </span>
          ))
        ) : (
          <span className="text-[10px]" style={{ color: "#A89880" }}>
            no concepts tagged yet
          </span>
        )}
      </div>
    </div>
  )
}
