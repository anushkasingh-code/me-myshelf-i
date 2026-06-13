import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")
  if (!query) return NextResponse.json([])

  const res = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10&fields=key,title,author_name,cover_i,first_publish_year,subject`
  )
  const data = await res.json()

  const books = data.docs.map((book: any) => ({
    olId: book.key?.replace("/works/", "") ?? "",
    title: book.title ?? "Unknown Title",
    author: book.author_name?.[0] ?? "Unknown Author",
    coverUrl: book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : null,
    year: book.first_publish_year ?? null,
    genres: book.subject?.slice(0, 3).join(", ") ?? null,
  }))

  return NextResponse.json(books)
}