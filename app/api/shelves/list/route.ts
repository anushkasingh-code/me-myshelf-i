import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { db } from "@/lib/db"

export const runtime = "nodejs"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json([])

  const shelves = await db.shelf.findMany({
    where: { userId: session.user.id, NOT: { name: "tbr" } },
    select: { id: true, name: true },
    orderBy: { createdAt: "asc" },
  })

  return NextResponse.json(shelves)
}