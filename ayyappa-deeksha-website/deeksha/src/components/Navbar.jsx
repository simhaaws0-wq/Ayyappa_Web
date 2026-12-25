import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Flame } from 'lucide-react'

const links = [['/', 'Home'], ['/routine', 'My Day'], ['/journey', '41 Days & Diary']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2 font-head font-bold text-gold"><Flame size={20} className="text-saffron" />My Deeksha</NavLink>
        <button className="cursor-pointer border-0 bg-transparent text-cream md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-3 md:flex md:w-auto md:flex-row md:pt-0`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}
              className={({ isActive }) => `rounded-full px-4 py-2 no-underline transition ${isActive ? 'bg-saffron text-ink' : 'text-cream hover:bg-maroon'}`}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
