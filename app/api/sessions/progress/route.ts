import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { sessionId, currentPage, totalPages } = await req.json()

  const updated = await db.readingSession.update({
    where: { id: sessionId },
    data: { 
      status: "reading",
      currentPage: currentPage || undefined,
      totalPages: totalPages || undefined
    },
    include: { book: true }
  })

  return NextResponse.json(updated)
}