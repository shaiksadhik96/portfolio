import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { navItems, profile } from '../data'
import { scrollTop } from '../utils'

export default function Footer() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <footer className="relative border-t border-white/5 px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-mono text-lg font-bold text-white"><span className="text-cyan-400">&lt;</span>{profile.name}<span className="text-violet-400"> /&gt;</span></p>
            <p className="text-sm text-slate-400">Cybersecurity Specialist & Full Stack Developer</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            {navItems.map((n) => <a key={n.id} href={`#${n.id}`} className="transition hover:text-cyan-300">{n.label}</a>)}
            <a href={profile.resume} download="Sadhik_Shaik_Resume.pdf" className="text-cyan-300 transition hover:text-white">Resume</a>
          </nav>
          <div className="flex gap-3 text-slate-400">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cyan-300"><FaGithub className="h-5 w-5" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cyan-300"><FaLinkedinIn className="h-5 w-5" /></a>
          </div>
        </div>
        <p className="mt-8 text-center font-mono text-xs text-slate-500">© {new Date().getFullYear()} {profile.name}. Designed & built with React, Tailwind & Framer Motion.</p>
      </footer>
      <AnimatePresence>
        {show && (
          <motion.button initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollTop} aria-label="Back to top"
            className="fixed right-6 bottom-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-[0_0_25px_rgba(34,211,238,.5)] hover:scale-110">
            <ArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
