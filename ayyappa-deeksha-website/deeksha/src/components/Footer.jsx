import Diya from './Diya.jsx'

export default function Footer() {
  return (
    <footer className="relative mt-10 bg-ink/90 text-center">
      <div className="kerala-border" />
      <div className="px-4 py-10">
        <div className="flex justify-center gap-6">{[0, 1, 2].map((i) => <Diya key={i} />)}</div>
        <p className="mt-5 font-head text-xl text-cream">MY AYYAPPA MALA DEEKSHA JOURNEY</p>
        <p className="text-cream/70">41 Days of Devotion. A Lifetime of Memories.</p>
        <p className="glow mt-4 font-display text-2xl text-gold">SWAMIYE SARANAM AYYAPPA 🙏</p>
      </div>
    </footer>
  )
}
