"use client"
import { useState, useEffect } from "react"
import { signIn } from "next-auth/react"

export default function LoginPage() {
  const [step, setStep] = useState<"entrance" | "open" | "login">("entrance")
  const [typed, setTyped] = useState("")
  const fullText = "me, my shelf & i"

  useEffect(() => {
    if (step !== "entrance") return
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 80)
    return () => clearInterval(interval)
  }, [step])

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "#F2EBE0" }}>

      {/* Ambient warm glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(196,134,58,0.08) 0%, transparent 70%)",
            filter: "blur(40px)",
          }} />
      </div>

      {/* Entrance step — bookstore door */}
      {step === "entrance" && (
        <div className="flex flex-col items-center"
          style={{ animation: "fadeIn 0.8s ease" }}>

          {/* Bookstore sign above door */}
          <div className="mb-6 text-center">
            <div className="text-xs font-semibold tracking-[0.3em] uppercase mb-1"
              style={{ color: "#A89880" }}>
              a reading companion
            </div>
          </div>

          {/* The book / door */}
          <div
            onClick={() => setStep("open")}
            className="relative cursor-pointer group"
            style={{ width: "220px", height: "280px" }}>

            {/* Book shadow */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-48 h-6"
              style={{
                background: "radial-gradient(ellipse, rgba(44,36,22,0.25), transparent 70%)",
                filter: "blur(6px)",
              }} />

            {/* Book cover */}
            <div className="w-full h-full rounded-lg relative overflow-hidden transition-all duration-500 group-hover:scale-105"
              style={{
                background: "linear-gradient(160deg, #5C3A1E 0%, #3A2010 60%, #2C1808 100%)",
                boxShadow: "6px 6px 30px rgba(44,36,22,0.4), -2px 0 8px rgba(0,0,0,0.3)",
              }}>

              {/* Book spine line */}
              <div className="absolute left-5 top-0 bottom-0 w-px"
                style={{ background: "rgba(255,255,255,0.06)" }} />

              {/* Worn texture lines */}
              <div className="absolute inset-0"
                style={{
                  background: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.01) 40px, rgba(255,255,255,0.01) 41px)",
                }} />

              {/* Gold top rule */}
              <div className="absolute top-10 left-10 right-10 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(196,134,58,0.6), transparent)" }} />

              {/* Title */}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-8">
                <div style={{
                  fontFamily: '"Dancing Script", cursive',
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "rgba(196,134,58,0.85)",
                  textAlign: "center",
                  lineHeight: 1.4,
                  letterSpacing: "0.02em",
                }}>
                  {typed}
                  <span className="animate-pulse" style={{ color: "rgba(196,134,58,0.5)" }}>
                    {typed.length < fullText.length ? "|" : ""}
                  </span>
                </div>

                {typed.length >= fullText.length && (
                  <div className="mt-4 text-center" style={{ animation: "fadeIn 0.6s ease" }}>
                    <div className="w-12 h-px mx-auto mb-3"
                      style={{ background: "rgba(196,134,58,0.4)" }} />
                    <div className="text-xs tracking-widest"
                      style={{
                        color: "rgba(196,134,58,0.5)",
                        fontFamily: "Inter, sans-serif",
                        letterSpacing: "0.2em",
                      }}>
                      tap to open
                    </div>
                    <div className="w-12 h-px mx-auto mt-3"
                      style={{ background: "rgba(196,134,58,0.4)" }} />
                  </div>
                )}
              </div>

              {/* Corner ornaments */}
              <div className="absolute top-6 left-8 w-4 h-4"
                style={{
                  borderTop: "1px solid rgba(196,134,58,0.3)",
                  borderLeft: "1px solid rgba(196,134,58,0.3)",
                }} />
              <div className="absolute top-6 right-8 w-4 h-4"
                style={{
                  borderTop: "1px solid rgba(196,134,58,0.3)",
                  borderRight: "1px solid rgba(196,134,58,0.3)",
                }} />
              <div className="absolute bottom-6 left-8 w-4 h-4"
                style={{
                  borderBottom: "1px solid rgba(196,134,58,0.3)",
                  borderLeft: "1px solid rgba(196,134,58,0.3)",
                }} />
              <div className="absolute bottom-6 right-8 w-4 h-4"
                style={{
                  borderBottom: "1px solid rgba(196,134,58,0.3)",
                  borderRight: "1px solid rgba(196,134,58,0.3)",
                }} />
            </div>
          </div>

          <p className="mt-6 text-xs italic" style={{ color: "#A89880" }}>
            a place for books that stayed
          </p>
        </div>
      )}

      {/* Open step — book opens, reveal */}
      {step === "open" && (
        <div className="flex flex-col items-center"
          style={{ animation: "fadeIn 0.5s ease" }}>
          <div className="mb-8 text-center">
            <h1 style={{
              fontFamily: '"Dancing Script", cursive',
              fontSize: "42px",
              fontWeight: 700,
              color: "#2C2416",
              lineHeight: 1.2,
            }}>
              me, my shelf & i
            </h1>
            <p className="mt-2 text-sm italic" style={{ color: "#8C8070" }}>
              a reading companion for people who feel too much about books
            </p>
          </div>

          {/* Mini bookshelf illustration */}
          <div className="mb-8 relative" style={{ width: "280px" }}>
            <div className="flex items-end gap-0.5 px-4">
              {[
                { h: 70, c: "#2D4A3E" }, { h: 85, c: "#4A3B28" },
                { h: 62, c: "#2C1A3A" }, { h: 78, c: "#1A2C44" },
                { h: 90, c: "#3A1C2C" }, { h: 68, c: "#1C3A2C" },
                { h: 75, c: "#3A2C1A" }, { h: 82, c: "#2D4A3E" },
              ].map((book, i) => (
                <div key={i} className="rounded-t-sm flex-1"
                  style={{
                    height: `${book.h}px`,
                    background: book.c,
                    borderRight: "1px solid rgba(0,0,0,0.2)",
                    borderLeft: "1px solid rgba(255,255,255,0.05)",
                  }} />
              ))}
            </div>
            {/* Shelf */}
            <div className="w-full h-4 rounded-sm"
              style={{
                background: "linear-gradient(180deg, #8B6914, #5A4010)",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              }} />
          </div>

          <button
            onClick={() => setStep("login")}
            className="px-8 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "#2C2416", color: "#F2EBE0" }}>
            enter your library →
          </button>
        </div>
      )}

      {/* Login step */}
      {step === "login" && (
        <div className="w-full max-w-sm p-8 rounded-2xl text-center"
          style={{
            background: "#FBF7F2",
            border: "1px solid #E2D9CC",
            animation: "fadeIn 0.4s ease",
            boxShadow: "0 8px 40px rgba(44,36,22,0.1)",
          }}>
          <div style={{
            fontFamily: '"Dancing Script", cursive',
            fontSize: "28px",
            fontWeight: 700,
            color: "#2C2416",
            marginBottom: "4px",
          }}>
            welcome back
          </div>
          <p className="text-sm mb-8" style={{ color: "#8C8070" }}>
            sign in to your library
          </p>

          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "#2C2416", color: "#F2EBE0" }}>
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            continue with google
          </button>

          <button
            onClick={() => setStep("open")}
            className="mt-3 text-xs"
            style={{ color: "#A89880" }}>
            ← back
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}