export default function Diya({ className = 'w-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="24" r="20" fill="#FF6B00" opacity=".16" />
      <g className="flame">
        <path d="M32 6c9 12 10 19 6 24a8 8 0 0 1-12 0c-4-5-3-12 6-24z" fill="#FF6B00" />
        <path d="M32 18c4 6 5 10 2 13a3 3 0 0 1-4 0c-3-3-2-7 2-13z" fill="#FFF4E5" />
      </g>
      <path d="M8 36h48c-3 12-12 18-24 18S11 48 8 36z" fill="#DDAA35" />
      <path d="M22 54h20l4 6H18z" fill="#a97b1f" />
    </svg>
  )
}
