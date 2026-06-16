"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, Plus, BookMarked, BookOpen } from "lucide-react"
import PageWrapper from "@/components/ui/PageWrapper"

type Book = {
  olId: string
  title: string
  author: string
  coverUrl: string | null
  year: number | null
  genres: string | null
}

type Shelf = {
  id: string
  name: string
}

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Book[]>([])
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState<string[]>([])
  const [shelves, setShelves] = useState<Shelf[]>([])
  const [selectedShelf, setSelectedShelf] = useState<string>("")

  useEffect(() => {
    fetch("/api/shelves/list")
      .then((r) => r.json())
      .then((data) => setShelves(data))
      .catch(() => {})
  }, [])

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    const res = await fetch(`/api/books/search?q=${encodeURIComponent(query)}`)
    const data = await res.json()
    setResults(data)
    setLoading(false)
  }

  async function addToTBR(book: Book) {
    await fetch("/api/books/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...book, addToTBR: true }),
    })
    setAdded((prev) => [...prev, book.olId])
  }

  async function addToShelf(book: Book, shelfId: string) {
    const addRes = await fetch("/api/books/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...book, addToTBR: false }),
    })
    const savedBook = await addRes.json()
    await fetch("/api/shelves/addbook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId: savedBook.id, shelfId }),
    })
    setAdded((prev) => [...prev, book.olId + shelfId])
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1"
          style={{ color: "#2C2416" }}>
          find a book
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          search any title or author  
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "#A89880" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search by title or author..."
            className="w-full pl-9 pr-4 py-3 rounded-xl text-sm outline-none"
            style={{
              background: "#FBF7F2",
              border: "1px solid #E2D9CC",
              color: "#2C2416",
              fontFamily: "Inter, sans-serif",
            }}
          />
        </div>
        <button type="submit"
          className="px-5 py-3 rounded-xl text-sm font-semibold"
          style={{ background: "#2C2416", color: "#F2EBE0" }}>
          search
        </button>
      </form>

      {loading && (
        <p className="text-sm text-center py-8" style={{ color: "#A89880" }}>
          searching the library...
        </p>
      )}

      <div className="flex flex-col gap-3">
        {results.map((book) => (
          <div key={book.olId}
            className="flex gap-4 p-4 rounded-2xl"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>

            {book.coverUrl ? (
              <img src={book.coverUrl} alt={book.title}
                className="w-12 h-16 rounded-lg object-cover shadow-sm shrink-0" />
            ) : (
              <div className="w-12 h-16 rounded-lg shrink-0 flex items-center justify-center text-lg font-bold text-white shadow-sm"
                style={{ background: "linear-gradient(135deg, #6B7C47, #4A5C2F)" }}>
                {book.title[0]}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="font-serif text-base font-semibold leading-tight mb-0.5"
                style={{ color: "#2C2416" }}>
                {book.title}
              </div>
              <div className="text-xs mb-1" style={{ color: "#8C8070" }}>
                {book.author} {book.year ? `· ${book.year}` : ""}
              </div>
              {book.genres && (
                <div className="text-[10px]" style={{ color: "#A89880" }}>
                  {book.genres}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5 shrink-0 justify-center">
              <button
                onClick={() => addToTBR(book)}
                disabled={added.includes(book.olId)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={added.includes(book.olId)
                  ? { background: "rgba(107,124,71,0.15)", color: "#6B7C47" }
                  : { background: "#2C2416", color: "#F2EBE0" }}>
                {added.includes(book.olId)
                  ? <><BookMarked size={11} /> added</>
                  : <><Plus size={11} /> tbr pile</>}
              </button>

              {shelves.length > 0 && (
                <select
                  onChange={(e) => {
                    if (e.target.value) addToShelf(book, e.target.value)
                    e.target.value = ""
                  }}
                  className="px-2 py-1.5 rounded-lg text-xs outline-none"
                  style={{
                    background: "rgba(107,124,71,0.08)",
                    border: "1px solid #E2D9CC",
                    color: "#6B7C47",
                    fontFamily: "Inter, sans-serif",
                  }}>
                  <option value="">+ shelf</option>
                  {shelves.map((shelf) => (
                    <option key={shelf.id} value={shelf.id}>
                      {shelf.name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        ))}
      </div>

      {!loading && results.length === 0 && query && (
        <div className="text-center py-12">
          <div className="text-3xl mb-3">📚</div>
          <p className="font-serif text-lg" style={{ color: "#2C2416" }}>no books found</p>
          <p className="text-sm mt-1" style={{ color: "#8C8070" }}>
            try a different title or author
          </p>
        </div>
      )}
    </div>
  )
}