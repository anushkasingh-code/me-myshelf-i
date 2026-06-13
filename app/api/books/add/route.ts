import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { olId, title, author, coverUrl, description, genres, shelfId, addToTBR } = await req.json()

  // upsert book — create if doesn't exist
  const book = await db.book.upsert({
    where: { olId },
    update: {},
    create: { olId, title, author, coverUrl, description, genres },
  })

  if (addToTBR) {
    // find or create TBR shelf for user
    let tbrShelf = await db.shelf.findFirst({
      where: { userId: session.user.id, name: "tbr" }
    })
    if (!tbrShelf) {
      tbrShelf = await db.shelf.create({
        data: { userId: session.user.id, name: "tbr", moodTag: "want to read" }
      })
    }
    // add to shelf if not already there
    const existing = await db.shelfBook.findFirst({
      where: { shelfId: tbrShelf.id, bookId: book.id }
    })
    if (!existing) {
      await db.shelfBook.create({
        data: { shelfId: tbrShelf.id, bookId: book.id }
      })
    }
  }

  if (shelfId) {
    const existing = await db.shelfBook.findFirst({
      where: { shelfId, bookId: book.id }
    })
    if (!existing) {
      await db.shelfBook.create({
        data: { shelfId, bookId: book.id }
      })
    }
  }

  return NextResponse.json(book)
}