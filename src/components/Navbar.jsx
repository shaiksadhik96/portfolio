import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Command } from 'lucide-react'
import { navItems } from '../data'

export default function Navbar({ onOpenPalette }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navItems.forEach(({ id }) => { const el = document.getElementById(id); el && obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <motion.div className="fixed top-0 left-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500"
        style={{ scaleX: progress }} />
      <motion.header className="fixed top-4 left-1/2 z-50 w-[92%] max-w-5xl -translate-x-1/2"
        initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.6, duration: 0.6 }}>
        <nav className="glass flex items-center justify-between rounded-2xl px-5 py-3 shadow-[0_0_40px_rgba(34,211,238,.08)]">
          <a href="#home" className="group flex items-center gap-3" aria-label="Home">
            <span className="relative grid h-10 w-10 place-items-center">
              <span className="absolute inset-0 rotate-45 rounded-[10px] bg-[conic-gradient(from_0deg,#22d3ee,#a855f7,#ec4899,#22d3ee)] opacity-90 transition-transform duration-700 group-hover:rotate-[225deg]" />
              <span className="absolute inset-[2px] rotate-45 rounded-[8px] bg-ink" />
              <span className="gradient-text relative font-mono text-[15px] font-bold tracking-tighter">SS</span>
            </span>
            <span className="leading-tight">
              <span className="cursor-blink block font-mono text-sm font-semibold text-white">~/portfolio</span>
              <span className="hidden font-mono text-[10px] tracking-wider text-slate-400 uppercase sm:block">Full Stack <span className="text-cyan-400">/</span> Cybersecurity</span>
            </span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((n) => (
              <li key={n.id} className="relative">
                <a href={`#${n.id}`} className={`relative z-10 block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active === n.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
                  {n.label}
                </a>
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/20 to-violet-500/20 ring-1 ring-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
              </li>
            ))}
          </ul>
          <button onClick={onOpenPalette} aria-label="Open command palette" title="Command palette (Ctrl+K)"
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[11px] text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300 md:flex">
            <Command className="h-3.5 w-3.5" />K
          </button>
          <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul className="glass mt-2 overflow-hidden rounded-2xl p-2 md:hidden"
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)}
                    className={`block rounded-lg px-4 py-3 ${active === n.id ? 'bg-white/10 text-white' : 'text-slate-400'}`}>{n.label}</a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
