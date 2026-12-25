// Original line art: temple roof, sanctum doorway and the 18 holy steps
export default function TempleArt({ className = '' }) {
  return (
    <svg viewBox="0 0 600 520" className={className} role="img" aria-label="Temple with a lit doorway above the eighteen holy steps">
      <defs>
        <radialGradient id="halo"><stop offset="0" stopColor="#FF6B00" stopOpacity=".75" /><stop offset="1" stopColor="#FF6B00" stopOpacity="0" /></radialGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#FFE09A" /><stop offset="1" stopColor="#9a6c18" /></linearGradient>
      </defs>
      <circle cx="300" cy="150" r="190" fill="url(#halo)" />
      <circle cx="300" cy="24" r="7" fill="url(#gold)" />
      <path d="M300 30v26" stroke="#DDAA35" strokeWidth="4" />
      <path d="M300 52 410 120H190z" fill="url(#gold)" />
      <path d="M165 118h270l34 34H131z" fill="#651B1B" stroke="#DDAA35" strokeWidth="3" />
      <rect x="180" y="152" width="240" height="108" fill="#21150D" stroke="#DDAA35" strokeWidth="3" />
      {[194, 222, 370, 398].map((x) => <rect key={x} x={x} y="152" width="9" height="108" fill="url(#gold)" />)}
      <path d="M260 260v-58a40 40 0 0 1 80 0v58z" fill="#FF6B00" />
      <path d="M272 260v-54a28 28 0 0 1 56 0v54z" fill="#FFE09A" />
      <g className="flame"><path d="M300 208c13 17 11 30 0 30s-13-13 0-30z" fill="#FF6B00" /></g>
      <path d="M286 242h28l-8 8v10h-12v-10z" fill="#651B1B" />
      {Array.from({ length: 18 }, (_, i) => {
        const w = 190 + i * 20
        return <rect key={i} x={300 - w / 2} y={262 + i * 13} width={w} height="10" rx="2" fill="url(#gold)" opacity={1 - i * 0.03} />
      })}
    </svg>
  )
}
