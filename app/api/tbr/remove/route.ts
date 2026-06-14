import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function DELETE(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { shelfBookId } = await req.json()

  const shelfBook = await db.shelfBook.findFirst({
    where: { id: shelfBookId },
    include: { shelf: true },
  })

  if (!shelfBook || shelfBook.shelf.userId !== session.user.id) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  await db.shelfBook.delete({ where: { id: shelfBookId } })
  return NextResponse.json({ success: true })
}