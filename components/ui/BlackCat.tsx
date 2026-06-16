// Realistic illustrated black cat components using proper SVG paths

export function PeekingCat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} style={{ overflow: "visible" }}>
      {/* Shadow under cat */}
      <ellipse cx="100" cy="118" rx="70" ry="6" fill="rgba(44,36,22,0.15)" />

      {/* Cat body/head — main shape */}
      <path d="M30 110 Q30 60 60 50 Q80 44 100 45 Q120 44 140 50 Q170 60 170 110 Z"
        fill="#1A1814" />

      {/* Left ear */}
      <path d="M52 62 Q44 35 62 40 Q66 50 64 60 Z" fill="#1A1814" />
      {/* Left inner ear */}
      <path d="M54 60 Q49 42 61 46 Q63 52 62 59 Z" fill="#4A2A2A" opacity="0.5" />

      {/* Right ear */}
      <path d="M148 62 Q156 35 138 40 Q134 50 136 60 Z" fill="#1A1814" />
      {/* Right inner ear */}
      <path d="M146 60 Q151 42 139 46 Q137 52 138 59 Z" fill="#4A2A2A" opacity="0.5" />

      {/* Forehead fur texture */}
      <path d="M85 48 Q100 44 115 48" stroke="#2A2420" strokeWidth="1" fill="none" opacity="0.4" />

      {/* Left eye white */}
      <ellipse cx="78" cy="72" rx="14" ry="16" fill="white" />
      {/* Left pupil */}
      <ellipse cx="78" cy="73" rx="7" ry="13" fill="#0D0D0D" />
      {/* Left eye shine */}
      <circle cx="74" cy="67" r="3.5" fill="white" opacity="0.9" />
      <circle cx="81" cy="70" r="1.5" fill="white" opacity="0.6" />
      {/* Left eye outline */}
      <ellipse cx="78" cy="72" rx="14" ry="16" fill="none" stroke="#0D0D0D" strokeWidth="1" />

      {/* Right eye white */}
      <ellipse cx="122" cy="72" rx="14" ry="16" fill="white" />
      {/* Right pupil */}
      <ellipse cx="122" cy="73" rx="7" ry="13" fill="#0D0D0D" />
      {/* Right eye shine */}
      <circle cx="118" cy="67" r="3.5" fill="white" opacity="0.9" />
      <circle cx="125" cy="70" r="1.5" fill="white" opacity="0.6" />
      {/* Right eye outline */}
      <ellipse cx="122" cy="72" rx="14" ry="16" fill="none" stroke="#0D0D0D" strokeWidth="1" />

      {/* Nose */}
      <path d="M96 88 Q100 85 104 88 Q100 93 96 88 Z" fill="#C4607A" />

      {/* Mouth */}
      <path d="M100 92 Q95 97 90 95" stroke="#0D0D0D" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M100 92 Q105 97 110 95" stroke="#0D0D0D" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Whiskers left */}
      <line x1="20" y1="86" x2="88" y2="90" stroke="#D4C8B0" strokeWidth="1.2" opacity="0.8" />
      <line x1="18" y1="92" x2="87" y2="93" stroke="#D4C8B0" strokeWidth="1.2" opacity="0.8" />
      <line x1="22" y1="98" x2="88" y2="96" stroke="#D4C8B0" strokeWidth="1.2" opacity="0.8" />

      {/* Whiskers right */}
      <line x1="180" y1="86" x2="112" y2="90" stroke="#D4C8B0" strokeWidth="1.2" opacity="0.8" />
      <line x1="182" y1="92" x2="113" y2="93" stroke="#D4C8B0" strokeWidth="1.2" opacity="0.8" />
      <line x1="178" y1="98" x2="112" y2="96" stroke="#D4C8B0" strokeWidth="1.2" opacity="0.8" />

      {/* Chest white patch */}
      <ellipse cx="100" cy="104" rx="18" ry="10" fill="#2A2420" opacity="0.3" />

      {/* Paws at bottom */}
      <ellipse cx="72" cy="112" rx="18" ry="8" fill="#1A1814" />
      <ellipse cx="128" cy="112" rx="18" ry="8" fill="#1A1814" />
      {/* Paw toes */}
      <ellipse cx="63" cy="112" rx="5" ry="4" fill="#161412" />
      <ellipse cx="72" cy="114" rx="5" ry="4" fill="#161412" />
      <ellipse cx="81" cy="112" rx="5" ry="4" fill="#161412" />
      <ellipse cx="119" cy="112" rx="5" ry="4" fill="#161412" />
      <ellipse cx="128" cy="114" rx="5" ry="4" fill="#161412" />
      <ellipse cx="137" cy="112" rx="5" ry="4" fill="#161412" />
    </svg>
  )
}

export function SleepingCat({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 70" className={className}>
      {/* Shadow */}
      <ellipse cx="90" cy="67" rx="80" ry="5" fill="rgba(44,36,22,0.12)" />

      {/* Body curled */}
      <path d="M20 55 Q20 30 50 25 Q75 20 95 28 Q130 20 155 35 Q165 45 160 55 Q140 65 100 62 Q60 65 20 55 Z"
        fill="#1A1814" />

      {/* Tail curling over body */}
      <path d="M155 35 Q175 20 170 10 Q165 2 155 8 Q148 14 155 22 Q160 28 150 32"
        stroke="#1A1814" strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* Tail tip */}
      <circle cx="154" cy="8" r="7" fill="#1A1814" />

      {/* Head */}
      <circle cx="42" cy="32" r="22" fill="#1A1814" />

      {/* Left ear */}
      <path d="M26 16 Q20 2 34 8 Q36 14 32 20 Z" fill="#1A1814" />
      <path d="M27 15 Q23 5 32 9 Q33 13 31 18 Z" fill="#3A1A1A" opacity="0.5" />

      {/* Right ear */}
      <path d="M52 14 Q60 2 56 12 Q53 16 50 18 Z" fill="#1A1814" />
      <path d="M53 14 Q59 5 56 12 Q53 15 51 17 Z" fill="#3A1A1A" opacity="0.5" />

      {/* Closed sleeping eyes — curved lines */}
      <path d="M30 30 Q34 26 38 30" stroke="#3A3530" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M44 30 Q48 26 52 30" stroke="#3A3530" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Little eyelashes */}
      <line x1="30" y1="30" x2="28" y2="27" stroke="#3A3530" strokeWidth="1" />
      <line x1="38" y1="30" x2="40" y2="27" stroke="#3A3530" strokeWidth="1" />
      <line x1="44" y1="30" x2="42" y2="27" stroke="#3A3530" strokeWidth="1" />
      <line x1="52" y1="30" x2="54" y2="27" stroke="#3A3530" strokeWidth="1" />

      {/* Nose */}
      <path d="M39 36 Q42 34 45 36 Q42 39 39 36 Z" fill="#C4607A" />

      {/* Mouth */}
      <path d="M42 39 Q39 42 36 41" stroke="#2A2420" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M42 39 Q45 42 48 41" stroke="#2A2420" strokeWidth="1" fill="none" strokeLinecap="round" />

      {/* Whiskers */}
      <line x1="8" y1="35" x2="34" y2="37" stroke="#C4B89A" strokeWidth="0.8" opacity="0.7" />
      <line x1="6" y1="40" x2="33" y2="39" stroke="#C4B89A" strokeWidth="0.8" opacity="0.7" />
      <line x1="72" y1="35" x2="50" y2="37" stroke="#C4B89A" strokeWidth="0.8" opacity="0.7" />
      <line x1="74" y1="40" x2="51" y2="39" stroke="#C4B89A" strokeWidth="0.8" opacity="0.7" />

      {/* Paws tucked under */}
      <ellipse cx="68" cy="56" rx="20" ry="8" fill="#161412" />
      <ellipse cx="105" cy="57" rx="18" ry="7" fill="#161412" />

      {/* Paw details */}
      <ellipse cx="60" cy="57" rx="5" ry="4" fill="#120F0E" />
      <ellipse cx="68" cy="59" rx="5" ry="4" fill="#120F0E" />
      <ellipse cx="76" cy="57" rx="5" ry="4" fill="#120F0E" />

      {/* Z z z sleeping */}
      <text x="62" y="18" style={{ fontFamily: "Georgia, serif", fontSize: "10px", fill: "#8C8070", opacity: 0.7 }}>z</text>
      <text x="70" y="12" style={{ fontFamily: "Georgia, serif", fontSize: "8px", fill: "#8C8070", opacity: 0.5 }}>z</text>
      <text x="77" y="7" style={{ fontFamily: "Georgia, serif", fontSize: "6px", fill: "#8C8070", opacity: 0.35 }}>z</text>
    </svg>
  )
}

export function PlantPot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 80" className={className}>
      {/* Pot body */}
      <path d="M12 40 L8 72 L52 72 L48 40 Z" fill="#8B6530" />
      {/* Pot shading */}
      <path d="M12 40 L8 72 L18 72 L20 40 Z" fill="rgba(0,0,0,0.15)" />
      <path d="M48 40 L52 72 L42 72 L40 40 Z" fill="rgba(255,255,255,0.08)" />

      {/* Pot rim */}
      <rect x="8" y="35" width="44" height="9" rx="3" fill="#9C7540" />
      {/* Rim highlight */}
      <rect x="8" y="35" width="44" height="3" rx="2" fill="rgba(255,255,255,0.15)" />

      {/* Soil */}
      <ellipse cx="30" cy="40" rx="21" ry="5" fill="#3A2010" />
      <ellipse cx="30" cy="39" rx="18" ry="3.5" fill="#4A2C14" />

      {/* Main stem */}
      <path d="M30 38 Q28 25 25 15" stroke="#4A7C3A" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Right stem branch */}
      <path d="M28 28 Q38 22 44 15" stroke="#5A8C4A" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Left leaf */}
      <path d="M25 15 Q10 8 8 18 Q15 28 25 22 Z" fill="#5C8C3A" />
      <path d="M25 15 Q10 8 8 18" stroke="#4A7C2A" strokeWidth="0.8" fill="none" />
      {/* Left leaf vein */}
      <path d="M25 15 Q16 14 10 18" stroke="#6A9C4A" strokeWidth="0.6" fill="none" opacity="0.6" />

      {/* Right leaf */}
      <path d="M44 15 Q56 6 56 18 Q50 26 40 20 Z" fill="#6B9C47" />
      <path d="M44 15 Q56 6 56 18" stroke="#5A8A36" strokeWidth="0.8" fill="none" />
      {/* Right leaf vein */}
      <path d="M44 15 Q52 13 55 17" stroke="#7AAC56" strokeWidth="0.6" fill="none" opacity="0.6" />

      {/* Top leaf */}
      <path d="M25 15 Q22 2 30 0 Q38 2 35 15 Z" fill="#4A8C3A" />
      {/* Top leaf vein */}
      <path d="M25 15 Q27 8 30 0" stroke="#5A9C4A" strokeWidth="0.6" fill="none" opacity="0.6" />

      {/* Small sprout */}
      <path d="M32 30 Q36 24 38 20" stroke="#6B9C47" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M38 20 Q44 16 42 12 Q36 14 38 20 Z" fill="#6B9C47" />

      {/* Pot bottom line */}
      <line x1="10" y1="72" x2="50" y2="72" stroke="#6B4F18" strokeWidth="1" />
    </svg>
  )
}