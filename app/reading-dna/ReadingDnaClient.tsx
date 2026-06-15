"use client"
import { useEffect, useState } from "react"

type Concept = { label: string; frequency: number }

const dnaColors = [
  "#6B7C47", "#C4863A", "#7C6B8C", "#4A7C6F",
  "#8C4A4A", "#4A6B8C", "#8C7C4A", "#6B4A7C",
]

export default function ReadingDnaClient({
  concepts,
  totalBooks,
  recentBooks,
}: {
  concepts: Concept[]
  totalBooks: number
  recentBooks: string[]
}) {
  const [narrative, setNarrative] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setTimeout(() => setAnimated(true), 100)
    if (concepts.length > 0) generateNarrative()
  }, [])

  async function generateNarrative() {
    if (concepts.length === 0) return
    setLoading(true)
    try {
      const res = await fetch("/api/ai/dna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concepts, totalBooks, recentBooks }),
      })
      const data = await res.json()
      setNarrative(data.narrative)
    } catch {
      setNarrative(null)
    }
    setLoading(false)
  }

  const maxFreq = concepts[0]?.frequency ?? 1
  const top10 = concepts.slice(0, 10)

  if (totalBooks === 0) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-serif text-3xl font-semibold mb-2"
          style={{ color: "#2C2416" }}>
          your reading dna
        </h1>
        <div className="text-center py-24">
          <div className="mb-6 flex justify-center">
            <DnaIllustration empty />
          </div>
          <p className="font-serif text-xl mb-2" style={{ color: "#2C2416" }}>
            your dna is still forming
          </p>
          <p className="text-sm" style={{ color: "#8C8070" }}>
            finish a book and write a reflection — your reading identity will emerge from there
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl pb-16">
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-semibold mb-1"
          style={{ color: "#2C2416" }}>
          your reading dna
        </h1>
        <p className="text-sm" style={{ color: "#8C8070" }}>
          extracted from {totalBooks} finished book{totalBooks !== 1 ? "s" : ""}
        </p>
      </div>

      {/* DNA helix visual */}
      <div className="rounded-2xl p-6 mb-4 overflow-hidden relative"
        style={{ background: "#2C2416", minHeight: "160px" }}>
        <div className="absolute inset-0 overflow-hidden">
          <DnaHelix concepts={top10} colors={dnaColors} animated={animated} />
        </div>
        <div className="relative z-10">
          <div className="text-[10px] font-semibold tracking-widest uppercase mb-2"
            style={{ color: "#C4863A" }}>
            ✦ sequence identified
          </div>
          <div className="flex flex-wrap gap-2 mt-16">
            {top10.map((c, i) => (
              <span key={c.label}
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "rgba(242,235,224,0.85)",
                  fontSize: `${Math.max(10, Math.min(14, 10 + (c.frequency / maxFreq) * 4))}px`,
                }}>
                {c.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* AI narrative */}
      <div className="rounded-2xl p-6 mb-4"
        style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
        <div className="text-[10px] font-semibold tracking-widest uppercase mb-3"
          style={{ color: "#A89880" }}>
          what your books say about you
        </div>
        {loading ? (
          <p className="text-sm italic" style={{ color: "#A89880" }}>
            reading between the lines...
          </p>
        ) : narrative ? (
          <p className="leading-relaxed"
            style={{
              color: "#2C2416",
              fontFamily: '"Playfair Display", serif',
              fontSize: "15px",
              lineHeight: "1.85",
            }}>
            {narrative}
          </p>
        ) : (
          <p className="text-sm italic" style={{ color: "#A89880" }}>
            add more reflections to unlock your narrative
          </p>
        )}
      </div>

      {/* Concept frequency bars */}
      <div className="rounded-2xl p-6 mb-4"
        style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
        <div className="text-[10px] font-semibold tracking-widest uppercase mb-4"
          style={{ color: "#A89880" }}>
          recurring themes
        </div>
        <div className="flex flex-col gap-3">
          {top10.map((concept, i) => (
            <div key={concept.label} className="flex items-center gap-3">
              <div className="text-xs font-medium w-36 truncate"
                style={{ color: "#2C2416" }}>
                {concept.label}
              </div>
              <div className="flex-1 h-2 rounded-full overflow-hidden"
                style={{ background: "#E2D9CC" }}>
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: animated
                      ? `${(concept.frequency / maxFreq) * 100}%`
                      : "0%",
                    background: dnaColors[i % dnaColors.length],
                    transitionDelay: `${i * 60}ms`,
                  }}
                />
              </div>
              <div className="text-[10px] w-4 text-right"
                style={{ color: "#A89880" }}>
                {concept.frequency}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All concepts tag cloud */}
      {concepts.length > 10 && (
        <div className="rounded-2xl p-6"
          style={{ background: "#FBF7F2", border: "1px solid #E2D9CC" }}>
          <div className="text-[10px] font-semibold tracking-widest uppercase mb-4"
            style={{ color: "#A89880" }}>
            full concept map
          </div>
          <div className="flex flex-wrap gap-2">
            {concepts.map((concept, i) => (
              <span key={concept.label}
                className="px-3 py-1 rounded-full font-medium transition-all"
                style={{
                  background: `${dnaColors[i % dnaColors.length]}18`,
                  color: dnaColors[i % dnaColors.length],
                  fontSize: `${Math.max(11, Math.min(18, 11 + (concept.frequency / maxFreq) * 7))}px`,
                  border: `1px solid ${dnaColors[i % dnaColors.length]}30`,
                }}>
                {concept.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function DnaHelix({
  concepts,
  colors,
  animated,
}: {
  concepts: Concept[]
  colors: string[]
  animated: boolean
}) {
  const points = 12
  return (
    <svg width="100%" height="160" viewBox="0 0 600 160"
      preserveAspectRatio="none">
      {Array.from({ length: points }).map((_, i) => {
        const x = (i / (points - 1)) * 600
        const y1 = 40 + Math.sin((i / points) * Math.PI * 2) * 30
        const y2 = 120 - Math.sin((i / points) * Math.PI * 2) * 30
        const color = colors[i % colors.length]
        return (
          <g key={i}>
            <line x1={x} y1={y1} x2={x} y2={y2}
              stroke={`${color}40`} strokeWidth="1" />
            <circle cx={x} cy={y1} r="4" fill={`${color}80`} />
            <circle cx={x} cy={y2} r="4" fill={`${color}50`} />
          </g>
        )
      })}
      {/* Strand 1 */}
      <polyline
        points={Array.from({ length: points }).map((_, i) => {
          const x = (i / (points - 1)) * 600
          const y = 40 + Math.sin((i / points) * Math.PI * 2) * 30
          return `${x},${y}`
        }).join(" ")}
        fill="none"
        stroke="rgba(196,134,58,0.3)"
        strokeWidth="1.5"
      />
      {/* Strand 2 */}
      <polyline
        points={Array.from({ length: points }).map((_, i) => {
          const x = (i / (points - 1)) * 600
          const y = 120 - Math.sin((i / points) * Math.PI * 2) * 30
          return `${x},${y}`
        }).join(" ")}
        fill="none"
        stroke="rgba(107,124,71,0.3)"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function DnaIllustration({ empty }: { empty?: boolean }) {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      {Array.from({ length: 8 }).map((_, i) => {
        const y = 10 + i * 13
        const x1 = 20 + Math.sin((i / 8) * Math.PI * 2) * 20
        const x2 = 100 - Math.sin((i / 8) * Math.PI * 2) * 20
        return (
          <g key={i}>
            <line x1={x1} y1={y} x2={x2} y2={y}
              stroke={empty ? "#E2D9CC" : "#6B7C47"}
              strokeWidth="1.5" opacity="0.4" />
            <circle cx={x1} cy={y} r="3"
              fill={empty ? "#E2D9CC" : "#C4863A"} opacity="0.5" />
            <circle cx={x2} cy={y} r="3"
              fill={empty ? "#E2D9CC" : "#6B7C47"} opacity="0.5" />
          </g>
        )
      })}
    </svg>
  )
}