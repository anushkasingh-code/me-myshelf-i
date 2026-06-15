"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, X } from "lucide-react"

export default function AddShelfButton({ primary }: { primary?: boolean }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [moodTag, setMoodTag] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleCreate() {
    if (!name.trim()) return
    setLoading(true)
    await fetch("/api/shelves/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, moodTag }),
    })
    setName("")
    setMoodTag("")
    setOpen(false)
    setLoading(false)
    router.refresh()
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
        style={primary
          ? { background: "#2C2416", color: "#F2EBE0" }
          : { background: "rgba(107,124,71,0.12)", color: "#6B7C47" }
        }>
        <Plus size={13} />
        add a shelf
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "rgba(44,36,22,0.4)" }}
          onClick={() => setOpen(false)}>
          <div className="w-full max-w-sm p-6 rounded-2xl"
            style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}
            onClick={(e) => e.stopPropagation()}>

            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl font-semibold"
                style={{ color: "#2C2416" }}>
                new shelf
              </h2>
              <button onClick={() => setOpen(false)}
                style={{ color: "#A89880" }}>
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-medium block mb-1.5"
                  style={{ color: "#8C8070" }}>
                  shelf name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. books that wrecked me"
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{
                    background: "#F2EBE0",
                    border: "1px solid #E2D9CC",
                    color: "#2C2416",
                    fontFamily: '"Caveat", cursive',
                    fontSize: "16px",
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleCreate()}
                />
              </div>

              <div>
                <label className="text-xs font-medium block mb-1.5"
                  style={{ color: "#8C8070" }}>
                  mood tag <span style={{ color: "#A89880" }}>(optional)</span>
                </label>
                <input
                  value={moodTag}
                  onChange={(e) => setMoodTag(e.target.value)}
                  placeholder="e.g. emotional devastation"
                  className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
                  style={{
                    background: "#F2EBE0",
                    border: "1px solid #E2D9CC",
                    color: "#2C2416",
                    fontFamily: "Inter, sans-serif",
                  }}
                />
              </div>

              <button
                onClick={handleCreate}
                disabled={loading || !name.trim()}
                className="w-full py-2.5 rounded-xl text-sm font-semibold mt-1"
                style={{ background: "#2C2416", color: "#F2EBE0" }}>
                {loading ? "creating..." : "create shelf"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}