import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { shelfBookId } = await req.json()

  // Verify the shelfBook belongs to the current user's TBR shelf
  const shelfBook = await db.shelfBook.findUnique({
    where: { id: shelfBookId },
    include: { shelf: true },
  })

  if (!shelfBook || shelfBook.shelf.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  // Delete the shelfBook
  await db.shelfBook.delete({
    where: { id: shelfBookId },
  })

  return NextResponse.json({ success: true })
}

export const runtime = "nodejs"
