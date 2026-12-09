import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Send, X } from 'lucide-react'
import Logo from './Logo'
import { NAV } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-gold-500/20 bg-black/75 backdrop-blur-xl' : 'bg-transparent'}`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Binary Bossess home"><Logo /></Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `relative py-2 text-sm transition-colors ${isActive ? 'text-white' : 'text-white/75 hover:text-gold-300'}`}>
              {({ isActive }) => (
                <>
                  {n.label}
                  {isActive && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-gold-400 shadow-[0_0_10px_#F5B83D]" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex"><Send size={15} /> Let’s Discuss</Link>
          <button onClick={() => setOpen((o) => !o)} className="rounded-lg border border-gold-500/40 p-2 text-gold-300 lg:hidden" aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-gold-500/20 bg-black/95 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block rounded-lg px-3 py-3 text-base ${isActive ? 'bg-gold-400/10 text-gold-300' : 'text-white/80'}`}>{n.label}</NavLink>
                </motion.div>
              ))}
              <Link to="/contact" className="btn-gold mt-2"><Send size={15} /> Let’s Discuss</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
