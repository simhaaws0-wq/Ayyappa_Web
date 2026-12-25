import { Check } from 'lucide-react'
import { commitments } from '../data/journey.js'
import useStorage from '../hooks/useStorage.js'
import { dateKey, useNow } from '../hooks/useDeeksha.js'
import Section, { Reveal } from './Section.jsx'

export default function Commitments() {
  const now = useNow()
  const [log, setLog] = useStorage('deeksha.checks', {})
  const key = dateKey(now)
  const done = log[key] || []
  const toggle = (id) => setLog({ ...log, [key]: done.includes(id) ? done.filter((x) => x !== id) : [...done, id] })

  return (
    <Section id="discipline" title="My Discipline & Lifestyle" intro={`Tap each commitment as you keep it. Today: ${done.length} of ${commitments.length}.`}>
      <div className="mb-8 h-3 overflow-hidden rounded-full bg-[#2b2724]">
        <div className="h-full bg-gradient-to-r from-saffron to-gold transition-all duration-700" style={{ width: `${(done.length / commitments.length) * 100}%` }} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {commitments.map(([id, label, Icon], i) => {
          const on = done.includes(id)
          return (
            <Reveal key={id} delay={(i % 3) * 0.08}>
              <button onClick={() => toggle(id)} aria-pressed={on} className={`glass flex h-full w-full cursor-pointer items-center gap-4 p-5 text-left text-lg text-cream ${on ? 'ring-2 ring-gold' : ''}`}>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${on ? 'bg-gold text-ink' : 'bg-maroon text-gold'}`}>{on ? <Check /> : <Icon />}</span>
                {label}
              </button>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
