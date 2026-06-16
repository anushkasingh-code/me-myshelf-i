import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import PageWrapper from "@/components/ui/PageWrapper"

export default async function ReflectionsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const reflections = await db.reflection.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      session: { include: { book: true } },
      concepts: { include: { concept: true } },
    },
  })

  return (
    <PageWrapper>
       <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: "#2C2416" }}>
          reflections
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {reflections.length} written
        </p>
      </div>

      {reflections.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">✍️</div>
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>
            no reflections yet
          </p>
          <p className="text-sm" style={{ color: "#8C8070" }}>
            finish a book and write about it to see your reflections here
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {reflections.map((r) => (
            <div key={r.id} className="p-5 rounded-2xl"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
              <div className="flex gap-3 mb-3">
                {r.session.book.coverUrl ? (
                  <img src={r.session.book.coverUrl} alt={r.session.book.title}
                    className="w-10 h-14 rounded object-cover shadow-sm shrink-0" />
                ) : (
                  <div className="w-10 h-14 rounded shrink-0 flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: "linear-gradient(135deg, #2D4A3E, #4A7C6F)" }}>
                    {r.session.book.title[0]}
                  </div>
                )}
                <div>
                  <div className="font-serif text-base font-semibold italic"
                    style={{ color: "#2C2416" }}>
                    {r.session.book.title}
                  </div>
                  <div className="text-xs" style={{ color: "#8C8070" }}>
                    {r.session.book.author}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "#A89880" }}>
                    {new Date(r.createdAt).toLocaleDateString("en-US", {
                      month: "long", year: "numeric"
                    })}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed italic mb-3"
                style={{ color: "#4A3728" }}>
                "{r.body.length > 200 ? r.body.slice(0, 200) + "..." : r.body}"
              </p>

              {r.concepts.length > 0 && (
                <div className="flex gap-1.5 flex-wrap">
                  {r.concepts.map((rc) => (
                    <span key={rc.conceptId}
                      className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                      style={{ background: "rgba(107,124,71,0.12)", color: "#6B7C47" }}>
                      {rc.concept.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
   </PageWrapper>
  )
}