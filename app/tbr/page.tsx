import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import TbrClient from "./TbrClient"
import PageWrapper from "@/components/ui/PageWrapper"

export default async function TbrPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const tbrShelf = await db.shelf.findFirst({
    where: { userId: session.user.id, name: "tbr" },
    include: {
      books: {
        include: {
          book: {
            select: {
              id: true,
              title: true,
              author: true,
              coverUrl: true,
              description: true,
            },
          },
        },
        orderBy: { addedAt: "desc" },
      },
    },
  })

  return (
    <PageWrapper>
      <TbrClient shelfBooks={tbrShelf?.books ?? []} />
    </PageWrapper>
  )
}