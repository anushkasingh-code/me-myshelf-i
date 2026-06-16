import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import ReadingDnaClient from "./ReadingDnaClient"
import PageWrapper from "@/components/ui/PageWrapper"

export default async function ReadingDnaPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const concepts = await db.concept.findMany({
    where: { userId: session.user.id },
    orderBy: { frequency: "desc" },
  })

  const totalBooks = await db.readingSession.count({
    where: { userId: session.user.id, status: "finished" },
  })

  const reflections = await db.reflection.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: {
      session: { include: { book: true } },
    },
  })

  const recentBooks = reflections.map((r) => r.session.book.title)

  return (
    <PageWrapper>
      <ReadingDnaClient
        concepts={concepts.map((c) => ({ label: c.label, frequency: c.frequency }))}
        totalBooks={totalBooks}
        recentBooks={recentBooks}
      />
    </PageWrapper>
  )
  
}