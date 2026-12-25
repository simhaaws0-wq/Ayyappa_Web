import { motion } from 'framer-motion'
import { schedule } from '../data/journey.js'
import { useNow } from '../hooks/useDeeksha.js'

export default function Timeline() {
  const now = useNow()
  const minutes = now.getHours() * 60 + now.getMinutes()
  return (
    <ol className="relative m-0 list-none p-0">
      <div className="absolute bottom-0 left-6 top-0 w-1 rounded bg-gradient-to-b from-saffron via-gold to-maroon shadow-[0_0_18px_#FF6B00] md:left-1/2 md:-ml-0.5" />
      {schedule.map((item, i) => {
        const Icon = item.icon
        const active = minutes >= item.start && minutes < item.end
        return (
          <motion.li key={item.title} className={`relative mb-8 pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-12' : 'md:pr-12'}`}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <span className={`absolute left-0 top-3 z-10 grid h-12 w-12 place-items-center rounded-full border-2 border-gold ${i % 2 ? 'md:-left-6' : 'md:left-auto md:-right-6'} ${active ? 'animate-pulse bg-saffron text-ink shadow-[0_0_28px_#FF6B00]' : 'bg-temple text-gold'}`}>
              <Icon size={22} />
            </span>
            <article className={`glass p-5 ${active ? 'ring-2 ring-saffron' : ''}`}>
              <p className="m-0 font-semibold text-saffron">{item.time}{active && <span className="ml-2 rounded-full bg-saffron px-2 text-sm text-ink">Now</span>}</p>
              <h3 className="my-1 font-head text-xl text-gold">{item.title}</h3>
              {item.points.map((p) => <p key={p} className="m-0 text-cream/80">{p}</p>)}
            </article>
          </motion.li>
        )
      })}
    </ol>
  )
}
