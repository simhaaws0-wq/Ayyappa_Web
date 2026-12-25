import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Particles from './components/Particles.jsx'
import Home from './pages/Home.jsx'
import Routine from './pages/Routine.jsx'
import Journey from './pages/Journey.jsx'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Particles />
      <Navbar />
      <motion.main key={pathname} className="relative z-10" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/routine" element={<Routine />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.main>
      <Footer />
    </>
  )
}
