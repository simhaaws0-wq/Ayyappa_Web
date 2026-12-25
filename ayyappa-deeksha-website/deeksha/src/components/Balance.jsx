import { useState } from 'react'
import { motion } from 'framer-motion'
import { balance } from '../data/journey.js'
import Section from './Section.jsx'

export default function Balance() {
  const [active, setActive] = useState(0)
  const item = balance[active]
  return (
    <Section id="balance" title="My Life Balance" intro="Five responsibilities, one journey.">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {balance.map(({ title, sub, icon: Icon }, i) => (
          <motion.button key={title} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => setActive(i)} aria-pressed={active === i}
            className={`glass cursor-pointer p-5 text-cream ${active === i ? 'ring-2 ring-saffron' : ''}`}>
            <Icon size={34} className="text-gold" />
            <span className="mt-3 block font-head font-bold">{title}</span>
            <span className="block text-sm text-cream/65">{sub}</span>
          </motion.button>
        ))}
      </div>
      <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass mt-6 p-6 text-center">
        <p className="m-0 font-semibold text-saffron">{item.hours}</p>
        <p className="m-0 mt-2 text-xl">{item.text}</p>
      </motion.div>
    </Section>
  )
}
