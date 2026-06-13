import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { bookId } = await req.json()

  const readingSession = await db.readingSession.create({
    data: {
      userId: session.user.id,
      bookId,
      status: "reading",
    },
    include: { book: true }
  })

  return NextResponse.json(readingSession)
}