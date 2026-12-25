import { TOTAL_DAYS } from '../data/journey.js'

export default function ProgressRing({ completed, percent, size = 190 }) {
  const r = 80
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox="0 0 190 190" role="img" aria-label={`${completed} of ${TOTAL_DAYS} days completed`}>
      <circle cx="95" cy="95" r={r} fill="none" stroke="#3a2b20" strokeWidth="13" />
      <circle cx="95" cy="95" r={r} fill="none" stroke="#DDAA35" strokeWidth="13" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - completed / TOTAL_DAYS)} transform="rotate(-90 95 95)"
        style={{ transition: 'stroke-dashoffset 1s', filter: 'drop-shadow(0 0 6px #FF6B00)' }} />
      <text x="95" y="96" textAnchor="middle" fill="#FFF4E5" fontSize="36" fontWeight="700">{percent}%</text>
      <text x="95" y="120" textAnchor="middle" fill="#DDAA35" fontSize="14">completed</text>
    </svg>
  )
}
