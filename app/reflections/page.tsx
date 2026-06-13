import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"

export default async function ReflectionsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  // Get all reflections for this user, ordered by date descending
  const reflections = await db.reflection.findMany({
    where: { userId: session.user.id },
    include: {
      session: { include: { book: true } },
      concepts: { include: { concept: true } },
    },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: "#2C2416" }}>
          reflections
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {reflections.length} reflection{reflections.length !== 1 ? "s" : ""} so far
        </p>
      </div>

      {/* Reflections list */}
      <div className="flex flex-col gap-4">
        {reflections.length > 0 ? (
          reflections.map((reflection) => {
            const finishedDate = reflection.session.finishedAt
              ? new Date(reflection.session.finishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : new Date(reflection.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })

            return (
              <div
                key={reflection.id}
                className="rounded-2xl p-6"
                style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
              >
                <div className="text-xs mb-3" style={{ color: "#A89880" }}>
                  on{" "}
                  <span className="font-serif text-sm" style={{ color: "#2C2416" }}>
                    {reflection.session.book.title}
                  </span>{" "}
                  · finished {finishedDate}
                </div>

                <p
                  className="text-sm leading-relaxed italic mb-4"
                  style={{ color: "#4A3728", fontFamily: '"Crimson Pro", serif' }}
                >
                  "{reflection.body}"
                </p>

                {/* Concepts */}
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
                      no concepts tagged
                    </span>
                  )}
                </div>
              </div>
            )
          })
        ) : (
          <div
            className="rounded-2xl p-12 text-center"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
          >
            <p className="font-serif text-lg mb-2" style={{ color: "#2C2416" }}>
              your reflections will appear here
            </p>
            <p className="text-sm" style={{ color: "#8C8070" }}>
              after you finish a book
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
