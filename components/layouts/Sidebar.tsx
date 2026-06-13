"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { BookOpen, Layers, Dna, PenLine, Plus, Search } from "lucide-react";
import { Shelf } from "@prisma/client";

type SidebarProps = {
  shelves?: Shelf[]
  tbrCount?: number
}

export default function Sidebar({ shelves = [], tbrCount = 0 }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen flex flex-col shrink-0"
      style={{ background: "#EDE4D6", borderRight: "1px solid #D6CBB8" }}>

      {/* Logo */}
      <div className="px-6 pt-7 pb-6 border-b" style={{ borderColor: "#D6CBB8" }}>
        <div className="font-serif font-bold leading-snug" style={{ fontSize: "17px", color: "#2C2416" }}>
          me, my shelf
        </div>
        <div className="font-serif font-bold italic" style={{ fontSize: "17px", color: "#6B7C47" }}>
          & i
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pt-4">
        <Link href="/search"
          className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm transition-all"
          style={{ background: "#F2EBE0", color: "#8C8070" }}>
          <Search size={13} />
          <span>find a book...</span>
        </Link>
      </div>

      {/* Home */}
      <div className="px-4 pt-3">
        <Link href="/dashboard"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all"
          style={pathname === "/dashboard"
            ? { background: "#2C2416", color: "#F2EBE0" }
            : { color: "#8C8070" }}>
          <BookOpen size={14} />
          home
        </Link>
      </div>

      {/* Shelves */}
      <div className="px-4 mt-5">
        <div className="px-3 mb-2 text-[10px] font-semibold tracking-widest uppercase"
          style={{ color: "#A89880" }}>
          your shelves
        </div>

        {shelves
          .filter((shelf) => shelf.name !== "tbr")
          .map((shelf) => (
            <Link key={shelf.id} href={`/shelves/${shelf.id}`}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all mb-0.5 group"
              style={pathname === `/shelves/${shelf.id}`
                ? { background: "#2C2416", color: "#F2EBE0" }
                : { color: "#6B5E4E" }}>

              {/* Handwritten shelf name */}
              <span className="flex-1 truncate"
                style={{
                  fontFamily: '"Caveat", cursive',
                  fontSize: "17px",
                  fontWeight: 500,
                  color: pathname === `/shelves/${shelf.id}` ? "#F2EBE0" : "#8C6A3F",
                  letterSpacing: "0.01em",
                }}>
                {shelf.name}
              </span>

              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold"
                style={{ background: "rgba(107,124,71,0.15)", color: "#6B7C47" }}>
                {shelf.books?.length || 0}
              </span>
            </Link>
          ))}

        {/* Add shelf */}
        <button className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all w-full mt-0.5"
          style={{ color: "#A89880" }}>
          <Plus size={13} />
          <span style={{ fontFamily: '"Caveat", cursive', fontSize: "16px" }}>
            add a shelf
          </span>
        </button>
      </div>

      {/* TBR */}
      <div className="px-4 mt-2">
        <Link href="/tbr"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all"
          style={pathname === "/tbr"
            ? { background: "#C4863A", color: "white" }
            : { color: "#6B5E4E" }}>
          <Layers size={14} />
          <span className="flex-1">tbr pile</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold"
            style={{ background: "rgba(196,134,58,0.15)", color: "#C4863A" }}>
            {tbrCount}
          </span>
        </Link>
      </div>

      {/* Divider */}
      <div className="mx-4 my-4" style={{ borderTop: "1px solid #D6CBB8" }} />

      {/* Reflections + DNA */}
      <div className="px-4 flex flex-col gap-0.5">
        <Link href="/reflections"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all"
          style={pathname === "/reflections"
            ? { background: "#2C2416", color: "#F2EBE0" }
            : { color: "#6B5E4E" }}>
          <PenLine size={14} />
          reflections
        </Link>

        <Link href="/reading-dna"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all"
          style={pathname === "/reading-dna"
            ? { background: "#2C2416", color: "#F2EBE0" }
            : { color: "#6B5E4E" }}>
          <Dna size={14} />
          reading dna
        </Link>
      </div>

      {/* Bottom avatar */}
      <div className="mt-auto px-4 pb-6 pt-4 border-t" style={{ borderColor: "#D6CBB8" }}>
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer"
          style={{ color: "#6B5E4E" }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: "#6B7C47" }}>
            A
          </div>
          <span className="text-sm font-medium">anushka</span>
        </div>
      </div>

    </aside>
  );
}