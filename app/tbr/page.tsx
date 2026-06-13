import { auth } from "@/auth"
import { db } from "@/lib/db"
import { redirect } from "next/navigation"
import TbrBookCard from "@/components/TbrBookCard"

export default async function TbrPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  // Get the TBR shelf for this user
  const tbrShelf = await db.shelf.findFirst({
    where: { userId: session.user.id, name: "tbr" },
    include: {
      books: {
        include: { book: true },
      },
    },
  })

  const books = tbrShelf?.books || []

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1" style={{ color: "#2C2416" }}>
          tbr pile
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          {books.length} book{books.length !== 1 ? "s" : ""} waiting to be read
        </p>
      </div>

      {/* Books list */}
      <div className="flex flex-col gap-3">
        {books.length > 0 ? (
          books.map((shelfBook) => (
            <TbrBookCard
              key={shelfBook.id}
              shelfBookId={shelfBook.id}
              book={shelfBook.book}
            />
          ))
        ) : (
          <div
            className="rounded-2xl p-12 text-center"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
          >
            <p className="font-serif text-lg mb-3" style={{ color: "#2C2416" }}>
              your pile is empty
            </p>
            <p className="text-sm mb-6" style={{ color: "#8C8070" }}>
              find a book to add to your tbr
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
