import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"

const gradients = [
  "linear-gradient(135deg, #2D4A3E, #4A7C6F)",
  "linear-gradient(135deg, #2C1A3A, #54306E)",
  "linear-gradient(135deg, #1A2C44, #2E507C)",
  "linear-gradient(135deg, #4A3B28, #7C6244)",
]

export default async function ShelfPage({ params }: { params: { id: string } }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const shelf = await db.shelf.findFirst({
    where: { id: params.id, userId: session.user.id },
    include: {
      books: {
        include: { book: true },
        orderBy: { addedAt: "desc" },
      },
    },
  })

  if (!shelf) {
    return (
      <div className="max-w-2xl">
        <p style={{ color: "#8C8070" }}>shelf not found</p>
        <Link href="/dashboard" style={{ color: "#6B7C47" }}>← back home</Link>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <Link href="/dashboard" className="text-xs mb-4 block" style={{ color: "#8C8070" }}>
          ← back
        </Link>
        <h1 style={{
          fontFamily: '"Caveat", cursive',
          fontSize: "36px",
          fontWeight: 600,
          color: "#2C2416",
          lineHeight: 1.2,
        }}>
          {shelf.name}
        </h1>
        {shelf.moodTag && (
          <p className="text-sm mt-1" style={{ color: "#8C8070" }}>{shelf.moodTag}</p>
        )}
        <p className="text-xs mt-1" style={{ color: "#A89880" }}>
          {shelf.books.length} book{shelf.books.length !== 1 ? "s" : ""}
        </p>
      </div>

      {shelf.books.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>this shelf is empty</p>
          <p className="text-sm mb-6" style={{ color: "#8C8070" }}>add books from search</p>
          <Link href="/search"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold"
            style={{ background: "#2C2416", color: "#F2EBE0" }}>
            find a book
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {shelf.books.map((sb, i) => (
            <div key={sb.id} className="p-4 rounded-2xl"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
              {sb.book.coverUrl ? (
                <img src={sb.book.coverUrl} alt={sb.book.title}
                  className="w-full h-40 object-cover rounded-lg mb-3 shadow-sm" />
              ) : (
                <div className="w-full h-40 rounded-lg mb-3 flex items-center justify-center text-3xl font-bold text-white shadow-sm"
                  style={{ background: gradients[i % gradients.length] }}>
                  {sb.book.title[0]}
                </div>
              )}
              <div className="font-serif text-sm font-semibold leading-tight mb-0.5"
                style={{ color: "#2C2416" }}>
                {sb.book.title}
              </div>
              <div className="text-xs" style={{ color: "#8C8070" }}>
                {sb.book.author}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}