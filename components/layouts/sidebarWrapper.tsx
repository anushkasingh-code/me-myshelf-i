import { auth } from "@/auth"
import { db } from "@/lib/db"
import Sidebar from "./Sidebar"

export default async function SidebarWrapper() {
  const session = await auth()
  if (!session?.user?.id) return <Sidebar shelves={[]} tbrCount={0} />

  const shelves = await db.shelf.findMany({
    where: { userId: session.user.id, NOT: { name: "tbr" } },
    include: { _count: { select: { books: true } } },
  })

  const tbrShelf = await db.shelf.findFirst({
    where: { userId: session.user.id, name: "tbr" },
    include: { _count: { select: { books: true } } },
  })

  return (
    <Sidebar
      shelves={shelves.map((s) => ({
        id: s.id,
        name: s.name,
        count: s._count.books,
      }))}
      tbrCount={tbrShelf?._count.books ?? 0}
    />
  )
}