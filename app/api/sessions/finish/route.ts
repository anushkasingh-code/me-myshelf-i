import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function PATCH(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { sessionId, hangoverRating } = await req.json()

  const updated = await db.readingSession.update({
    where: { id: sessionId },
    data: {
      status: "finished",
      finishedAt: new Date(),
      hangoverRating,
    },
  })

  return NextResponse.json({ session: updated, redirectTo: `/reflect/${sessionId}` })
}