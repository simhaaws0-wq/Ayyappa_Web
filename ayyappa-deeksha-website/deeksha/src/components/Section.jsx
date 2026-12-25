import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay }}>
      {children}
    </motion.div>
  )
}

export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal className="mb-10 text-center">
        <h2 className="glow font-head text-2xl font-bold text-gold sm:text-4xl">{title}</h2>
        <div className="kerala-border mx-auto mt-4 w-40" />
        {intro && <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/75">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}
