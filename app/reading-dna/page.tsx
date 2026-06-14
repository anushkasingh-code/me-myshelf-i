import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"

export default async function ReadingDnaPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const concepts = await db.concept.findMany({
    where: { userId: session.user.id },
    orderBy: { frequency: "desc" },
    take: 10,
  })

  const totalBooks = await db.readingSession.count({
    where: { userId: session.user.id, status: "finished" },
  })

  const maxFreq = concepts[0]?.frequency ?? 1

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: "#2C2416" }}>
          your reading dna
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          across {totalBooks} book{totalBooks !== 1 ? "s" : ""}, your mind keeps returning to...
        </p>
      </div>

      {concepts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🧬</div>
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>
            your dna is still forming
          </p>
          <p className="text-sm" style={{ color: "#8C8070" }}>
            finish a book and write a reflection to see your reading dna grow
          </p>
        </div>
      ) : (
        <>
          <div className="p-6 rounded-2xl mb-6"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
            <div className="flex flex-col gap-3">
              {concepts.map((concept, i) => (
                <div key={concept.id} className="flex items-center gap-3">
                  <div className="text-xs font-medium w-32 truncate"
                    style={{ color: "#2C2416" }}>
                    {concept.label}
                  </div>
                  <div className="flex-1 h-2 rounded-full overflow-hidden"
                    style={{ background: "#E2D9CC" }}>
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${(concept.frequency / maxFreq) * 100}%`,
                        background: i % 2 === 0 ? "#6B7C47" : "#C4863A",
                      }} />
                  </div>
                  <div className="text-xs w-6 text-right" style={{ color: "#A89880" }}>
                    {concept.frequency}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {concepts.map((concept) => (
              <span key={concept.id}
                className="px-3 py-1 rounded-full font-medium"
                style={{
                  background: "rgba(107,124,71,0.1)",
                  color: "#6B7C47",
                  fontSize: `${Math.max(12, Math.min(22, 12 + (concept.frequency / maxFreq) * 10))}px`,
                }}>
                {concept.label}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  )
}