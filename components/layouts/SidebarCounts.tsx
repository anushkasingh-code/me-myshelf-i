import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Sidebar from "./Sidebar"

export default async function SidebarCounts() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  // Fetch all shelves for this user
  const shelves = await db.shelf.findMany({
    where: { userId: session.user.id },
    include: {
      books: true,
    },
    orderBy: { createdAt: "asc" },
  })

  // Get TBR shelf specifically
  const tbrShelf = shelves.find((shelf) => shelf.name === "tbr")
  const tbrCount = tbrShelf?.books.length || 0

  return <Sidebar shelves={shelves} tbrCount={tbrCount} />
}
