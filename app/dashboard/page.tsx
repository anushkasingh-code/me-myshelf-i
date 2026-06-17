import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import DashboardReadingCard from "@/components/DashboardReadingCard"
import DashboardReadReceipt from "@/components/DashboardReadReceipt"
import DashboardReflection from "@/components/DashboardReflection"
import PageWrapper from "@/components/ui/PageWrapper"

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

  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? "good morning" :
    hour < 17 ? "good afternoon" :
    hour < 21 ? "good evening" : "reading late?"

  const subtext =
    currentlyReading
      ? `you're ${Math.round(((currentlyReading.currentPage ?? 0) / (currentlyReading.totalPages ?? 100)) * 100)}% through ${currentlyReading.book.title}. don't stop now.`
      : tbrCount > 0
      ? `${tbrCount} book${tbrCount !== 1 ? "s" : ""} waiting in your pile. the cat is getting impatient.`
      : "your shelves are quiet. find something that calls to you."

  return (
    <PageWrapper>
      <div className="max-w-2xl">

        {/* Greeting */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-semibold mb-1"
            style={{ color: "#2C2416" }}>
            {greeting}, {user.name?.split(" ")[0]}.
          </h1>
          <p className="text-sm" style={{ color: "#8C8070" }}>
            {subtext}
          </p>
        </div>

        {/* Currently Reading Card or Empty State */}
        {currentlyReading ? (
          <DashboardReadingCard session={currentlyReading} />
        ) : (
          <div className="rounded-2xl p-8 mb-4 relative overflow-hidden"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
            {/* Warm ambient glow */}
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(196,134,58,0.08), transparent 70%)",
                filter: "blur(20px)",
              }} />
            <div className="relative text-center">
              {/* Mini shelf illustration */}
              <div className="flex items-end justify-center gap-0.5 mb-1 mx-auto" style={{ width: "120px" }}>
                {[50, 65, 45, 70, 55].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-sm"
                    style={{
                      height: `${h}px`,
                      background: ["#2D4A3E","#4A3B28","#2C1A3A","#1A2C44","#3A1C2C"][i],
                      borderRight: "1px solid rgba(0,0,0,0.15)",
                    }} />
                ))}
              </div>
              <div className="w-full h-2 mx-auto rounded-sm mb-4"
                style={{
                  maxWidth: "120px",
                  background: "linear-gradient(180deg, #8B6914, #5A4010)",
                }} />
              <p className="font-serif text-lg mb-2" style={{ color: "#2C2416" }}>
                no books in progress
              </p>
              <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
                start a new book from your tbr pile or find one
              </p>
              <Link href="/search"
                className="inline-block px-5 py-2 rounded-lg text-sm font-semibold"
                style={{ background: "#2C2416", color: "#F2EBE0" }}>
                find a book
              </Link>
            </div>
          </div>
        )}

        {/* Read Receipt */}
        {finishedBook && <DashboardReadReceipt session={finishedBook} />}

        {/* Recent Reflection or Empty */}
        {recentReflection ? (
          <DashboardReflection reflection={recentReflection} />
        ) : (
          <div className="rounded-2xl p-5 text-center"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
            <p className="text-sm" style={{ color: "#8C8070" }}>
              your reflections will appear here after you finish a book
            </p>
          </div>
        )}

      </div>
    </PageWrapper>
  )
}