import { TOTAL_DAYS } from '../data/journey.js'
import { addDays, dateKey, formatDate } from '../hooks/useDeeksha.js'
import ProgressRing from './ProgressRing.jsx'

export default function Tracker({ deeksha, selected, onSelect, entries }) {
  const { start, startDate, setStartDate, completed, percent, remaining, currentDay, finished } = deeksha
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
      <div className="glass flex flex-col items-center gap-3 p-6 text-center">
        <ProgressRing completed={completed} percent={percent} />
        <p className="m-0"><b className="text-2xl text-gold">{completed}</b> days completed</p>
        <p className="m-0"><b className="text-2xl text-saffron">{remaining}</b> days remaining{!finished && currentDay > 0 ? ' after today' : ''}</p>
        <label className="w-full text-left text-cream/70">Deeksha start date
          <input type="date" className="field mt-1" value={startDate} onChange={(e) => e.target.value && setStartDate(e.target.value)} />
        </label>
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-7 sm:gap-3">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => {
          const day = i + 1
          const date = addDays(start, i)
          const done = day <= completed
          const today = !finished && day === currentDay
          const written = Boolean(entries[dateKey(date)])
          return (
            <button key={day} onClick={() => onSelect(day)} aria-pressed={selected === day}
              title={formatDate(date)} aria-label={`Day ${day}, ${formatDate(date)}${done ? ', completed' : today ? ', today' : ''}${written ? ', diary written' : ''}`}
              className={`relative aspect-square cursor-pointer rounded-xl border text-lg font-bold transition hover:scale-110
                ${today ? 'animate-pulse border-cream bg-saffron text-ink shadow-[0_0_24px_#FF6B00]'
                  : done ? 'border-gold bg-gradient-to-br from-[#FFE09A] to-gold text-ink shadow-[0_0_14px_rgba(221,170,53,.6)]'
                  : 'border-transparent bg-[#2b2724] text-[#8b8580]'}
                ${selected === day ? 'ring-4 ring-cream' : ''}`}>
              {day}
              {written && <span className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-maroon" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
