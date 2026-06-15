import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function DELETE(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { shelfId } = await req.json()

  const shelf = await db.shelf.findFirst({
    where: { id: shelfId, userId: session.user.id }
  })

  if (!shelf) return NextResponse.json({ error: "Not found" }, { status: 404 })

  await db.shelfBook.deleteMany({ where: { shelfId } })
  await db.shelf.delete({ where: { id: shelfId } })

  return NextResponse.json({ success: true })
}