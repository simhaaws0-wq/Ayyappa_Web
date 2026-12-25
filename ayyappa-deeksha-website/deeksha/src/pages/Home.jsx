import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import useDeeksha, { formatDate, addDays } from '../hooks/useDeeksha.js'
import { TOTAL_DAYS } from '../data/journey.js'
import TempleArt from '../components/TempleArt.jsx'
import Diya from '../components/Diya.jsx'
import Commitments from '../components/Commitments.jsx'
import Balance from '../components/Balance.jsx'
import Devotion from '../components/Devotion.jsx'

export default function Home() {
  const d = useDeeksha()
  // Put your own Swami photo at public/images/ayyappa.jpg to show it in the hero
  const [photo, setPhoto] = useState(true)
  const day = d.notStarted ? 'Soon' : d.finished ? 'Complete' : d.currentDay
  const stats = [['Total Deeksha', `${TOTAL_DAYS} Days`], ['Current Day', day], ['Remaining Days', d.remaining], ['Spiritual Progress', `${d.percent}%`]]

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <motion.div className="text-center lg:text-left" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Diya className="w-16" />
          <h1 className="glow my-3 font-display text-4xl leading-tight text-gold sm:text-6xl">SWAMIYE SARANAM AYYAPPA</h1>
          <p className="font-head text-xl">My 41 Days of Devotion, Discipline &amp; Transformation</p>
          <p className="text-lg text-saffron">One Journey. One Faith. One Swami.</p>
          <Link to="/journey" className="btn btn-saffron mt-4 no-underline">EXPLORE MY JOURNEY <ArrowRight size={18} /></Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
          {photo && <img src="./images/ayyappa.jpg" alt="Lord Ayyappa" onError={() => setPhoto(false)} className="mx-auto max-h-[520px] w-full rounded-t-full border-4 border-solid border-gold object-cover shadow-[0_0_60px_rgba(255,107,0,.45)]" />}
          {!photo && <TempleArt className="w-full" />}
        </motion.div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="glass p-5 text-center">
              <p className="m-0 text-3xl font-bold text-gold">{value}</p>
              <p className="m-0 text-cream/70">{label}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-cream/60">{formatDate(d.start)} to {formatDate(addDays(d.start, TOTAL_DAYS - 1))}</p>
      </div>

      <Commitments />
      <Balance />
      <Devotion />
    </>
  )
}
