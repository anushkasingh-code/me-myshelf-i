import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import DashboardReadingCard from "@/components/DashboardReadingCard"
import DashboardReadReceipt from "@/components/DashboardReadReceipt"
import DashboardReflection from "@/components/DashboardReflection"

export default async function Dashboard() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: {
      sessions: {
        include: { book: true, reflection: true },
        orderBy: { startedAt: "desc" },
      },
      reflections: {
        include: {
          session: { include: { book: true } },
          concepts: { include: { concept: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  })

  if (!user) redirect("/login")

  const currentlyReading = user.sessions.find((s) => s.status === "reading")
  const finishedBook = user.sessions.find((s) => s.status === "finished")

  const tbrShelf = await db.shelf.findFirst({
    where: { userId: user.id, name: "tbr" },
    include: { books: true },
  })

  const tbrCount = tbrShelf?.books.length || 0
  const recentReflection = user.reflections[0]

  return (
    <div className="max-w-2xl">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: "#2C2416" }}>
          good evening, {user.name}.
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          you have {currentlyReading ? 1 : 0} book in progress and {tbrCount} waiting in your
          pile.
        </p>
      </div>

      {/* Currently Reading Card or Empty State */}
      {currentlyReading ? (
        <DashboardReadingCard session={currentlyReading} />
      ) : (
        <div
          className="rounded-2xl p-8 mb-4 text-center"
          style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
        >
          <div className="text-5xl mb-4">📖</div>
          <p className="font-serif text-lg mb-2" style={{ color: "#2C2416" }}>
            no books in progress
          </p>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
            start a new book from your tbr pile or find one
          </p>
          <Link
            href="/search"
            className="inline-block px-5 py-2 rounded-lg text-sm font-semibold"
            style={{ background: "#2C2416", color: "#F2EBE0" }}
          >
            find a book
          </Link>
        </div>
      )}

      {/* Read Receipt */}
      {finishedBook && <DashboardReadReceipt session={finishedBook} />}

      {/* Recent Reflection or Empty */}
      {recentReflection ? (
        <DashboardReflection reflection={recentReflection} />
      ) : (
        <div
          className="rounded-2xl p-5 text-center"
          style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
        >
          <p className="text-sm" style={{ color: "#8C8070" }}>
            your reflections will appear here after you finish a book
          </p>
        </div>
      )}
    </div>
  )
}