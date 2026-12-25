import Diya from './Diya.jsx'
import TempleArt from './TempleArt.jsx'
import { Reveal } from './Section.jsx'

export default function Devotion() {
  return (
    <section className="relative isolate mx-auto my-16 max-w-6xl overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-b from-maroon/70 to-temple px-5 py-16 text-center">
      <TempleArt className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto w-full max-w-2xl opacity-20" />
      <Reveal>
        <h2 className="glow font-display text-3xl text-gold sm:text-5xl">SWAMIYE SARANAM AYYAPPA</h2>
        <p className="mx-auto mt-8 max-w-2xl text-xl italic">“On this path, every early morning is a new beginning, every prayer gives me strength, and every challenge teaches me discipline.”</p>
        <p className="mx-auto mt-6 max-w-2xl text-xl italic">“Through devotion, patience, hard work, and faith, I am becoming a better version of myself.”</p>
        <div className="mt-8 flex justify-center gap-8"><Diya className="w-16" /><Diya className="w-16" /></div>
      </Reveal>
    </section>
  )
}
