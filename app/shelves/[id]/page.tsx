import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import TbrBookCard from "@/components/TbrBookCard"

export default async function ShelfPage({ params }: { params: { id: string } }) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  // Get the shelf
  const shelf = await db.shelf.findUnique({
    where: { id: params.id },
    include: {
      books: {
        include: { book: true },
      },
    },
  })

  // Verify shelf belongs to current user
  if (!shelf || shelf.userId !== session.user.id) {
    return (
      <div className="max-w-2xl">
        <div
          className="rounded-2xl p-12 text-center"
          style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
        >
          <p className="font-serif text-lg" style={{ color: "#2C2416" }}>
            shelf not found
          </p>
        </div>
      </div>
    )
  }

  const books = shelf.books || []

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: "#2C2416" }}>
          {shelf.name}
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {books.length} book{books.length !== 1 ? "s" : ""} on this shelf
        </p>
      </div>

      {/* Books list */}
      <div className="flex flex-col gap-3">
        {books.length > 0 ? (
          books.map((shelfBook) => (
            <div
              key={shelfBook.id}
              className="rounded-2xl p-5 flex gap-4 transition-all hover:shadow-md"
              style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
            >
              {/* Cover */}
              <div className="relative shrink-0">
                {shelfBook.book.coverUrl ? (
                  <img
                    src={shelfBook.book.coverUrl}
                    alt={shelfBook.book.title}
                    className="w-16 h-24 rounded-lg shadow-md object-cover"
                  />
                ) : (
                  <div
                    className="w-16 h-24 rounded-lg flex items-center justify-center text-2xl shadow-md font-bold"
                    style={{ background: "linear-gradient(135deg, #6B7C47, #4A5C2F)", color: "white" }}
                  >
                    {shelfBook.book.title[0].toUpperCase()}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3
                  className="font-serif text-lg font-semibold leading-tight mb-0.5 truncate"
                  style={{ color: "#2C2416" }}
                >
                  {shelfBook.book.title}
                </h3>
                <p className="text-sm" style={{ color: "#8C8070" }}>
                  {shelfBook.book.author}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div
            className="rounded-2xl p-12 text-center"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
          >
            <p className="font-serif text-lg mb-3" style={{ color: "#2C2416" }}>
              no books on this shelf yet
            </p>
            <p className="text-sm" style={{ color: "#8C8070" }}>
              add books from the search page
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
