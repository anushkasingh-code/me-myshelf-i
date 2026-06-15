import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { name, moodTag } = await req.json()

  if (!name?.trim()) return NextResponse.json({ error: "Name required" }, { status: 400 })

  const shelf = await db.shelf.create({
    data: {
      userId: session.user.id,
      name: name.toLowerCase().trim(),
      moodTag: moodTag?.trim() || null,
    },
  })

  return NextResponse.json(shelf)
}