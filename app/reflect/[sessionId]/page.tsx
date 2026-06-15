import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import ReflectClient from "./ReflectClient"

export default async function ReflectPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const readingSession = await db.readingSession.findUnique({
    where: { id: sessionId },
    include: { book: true },
  })

  if (!readingSession || readingSession.userId !== session.user.id) {
    redirect("/dashboard")
  }

  return (
    <ReflectClient
      sessionId={sessionId}
      book={{
        id: readingSession.book.id,
        title: readingSession.book.title,
        author: readingSession.book.author,
        coverUrl: readingSession.book.coverUrl,
      }}
    />
  )
}