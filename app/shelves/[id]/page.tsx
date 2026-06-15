import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import ShelfClient from "./ShelfClient"

export default async function ShelfPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const shelf = await db.shelf.findFirst({
    where: { id, userId: session.user.id },
    include: {
      books: {
        include: {
          book: {
            include: {
              sessions: {
                where: {
                  userId: session.user.id,
                  status: "finished",
                },
                include: {
                  reflection: {
                    include: {
                      concepts: { include: { concept: true } },
                    },
                  },
                },
                take: 1,
              },
            },
          },
        },
        orderBy: { addedAt: "desc" },
      },
    },
  })

  if (!shelf) {
    return (
      <div className="max-w-2xl">
        <p style={{ color: "#8C8070" }}>shelf not found</p>
        <Link href="/shelves" style={{ color: "#6B7C47" }}>← back</Link>
      </div>
    )
  }

  const books = shelf.books.map((sb) => ({
    shelfBookId: sb.id,
    id: sb.book.id,
    title: sb.book.title,
    author: sb.book.author,
    coverUrl: sb.book.coverUrl,
    sessionId: sb.book.sessions[0]?.id ?? null,
    reflection: sb.book.sessions[0]?.reflection
      ? {
          body: sb.book.sessions[0].reflection.body,
          concepts: sb.book.sessions[0].reflection.concepts.map(
            (rc) => rc.concept.label
          ),
        }
      : null,
    hangoverRating: sb.book.sessions[0]?.hangoverRating ?? null,
  }))

  return (
    <ShelfClient
      shelfId={shelf.id}
      shelfName={shelf.name}
      moodTag={shelf.moodTag}
      books={books}
    />
  )
}