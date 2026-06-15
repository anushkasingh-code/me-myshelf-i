import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { bookId, shelfId } = await req.json()

  const shelf = await db.shelf.findFirst({
    where: { id: shelfId, userId: session.user.id }
  })

  if (!shelf) return NextResponse.json({ error: "Shelf not found" }, { status: 404 })

  const existing = await db.shelfBook.findFirst({
    where: { shelfId, bookId }
  })

  if (existing) return NextResponse.json({ error: "Already on shelf" }, { status: 400 })

  const shelfBook = await db.shelfBook.create({
    data: { shelfId, bookId }
  })

  return NextResponse.json(shelfBook)
}