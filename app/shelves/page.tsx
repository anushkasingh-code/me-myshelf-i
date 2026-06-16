import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import AddShelfButton from "./AddShelfButton"
import PageWrapper from "@/components/ui/PageWrapper"

export default async function ShelvesPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const shelves = await db.shelf.findMany({
    where: { userId: session.user.id, NOT: { name: "tbr" } },
    include: { _count: { select: { books: true } } },
    orderBy: { createdAt: "asc" },
  })

  return (
    <div className="max-w-2xl">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold mb-1"
            style={{ color: "#2C2416" }}>
            your shelves
          </h1>
          <p className="text-sm" style={{ color: "#8C8070" }}>
            {shelves.length} shelf{shelves.length !== 1 ? "ves" : ""}
          </p>
        </div>
        <AddShelfButton />
      </div>

      {shelves.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🗂️</div>
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>
            no shelves yet
          </p>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
            create your first shelf to organise your books
          </p>
          <AddShelfButton primary />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {shelves.map((shelf) => (
            <Link key={shelf.id} href={`/shelves/${shelf.id}`}
              className="flex items-center gap-4 p-5 rounded-2xl transition-all group"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
              <div className="flex-1">
                <div style={{
                  fontFamily: '"Dancing Script", cursive',
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#2C2416",
                  lineHeight: 1.2,
                }}>
                  {shelf.name}
                </div>
                {shelf.moodTag && (
                  <div className="text-xs mt-0.5" style={{ color: "#8C8070" }}>
                    {shelf.moodTag}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-1 rounded-full"
                  style={{ background: "rgba(107,124,71,0.12)", color: "#6B7C47" }}>
                  {shelf._count.books} book{shelf._count.books !== 1 ? "s" : ""}
                </span>
                <span style={{ color: "#A89880" }}>→</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
  return (
  <PageWrapper>
    <div className="max-w-2xl">
      ...
    </div>
  </PageWrapper>
)
}
