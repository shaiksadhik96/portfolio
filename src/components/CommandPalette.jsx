import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Home, Briefcase, FolderGit2, Cpu, Trophy, User, Mail, Download, CornerDownLeft } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data'
import { scrollToId } from '../utils'

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const input = useRef(null)

  const items = useMemo(() => {
    const go = (id) => () => scrollToId(id)
    const link = (href, newTab = true) => () => (newTab ? window.open(href, '_blank', 'noopener') : (window.location.href = href))
    return [
      { label: 'Go to Home', hint: 'Section', icon: Home, run: go('home') },
      { label: 'Go to Experience', hint: 'Section', icon: Briefcase, run: go('experience') },
      { label: 'Go to Projects', hint: 'Section', icon: FolderGit2, run: go('projects') },
      { label: 'Go to Skills', hint: 'Section', icon: Cpu, run: go('skills') },
      { label: 'Go to Achievements', hint: 'Section', icon: Trophy, run: go('achievements') },
      { label: 'Go to About', hint: 'Section', icon: User, run: go('about') },
      { label: 'Go to Contact', hint: 'Section', icon: Mail, run: go('contact') },
      { label: 'Download Resume', hint: 'PDF', icon: Download, run: () => { const a = document.createElement('a'); a.href = profile.resume; a.download = 'Sadhik_Shaik_Resume.pdf'; a.click() } },
      { label: 'Send an email', hint: profile.email, icon: Mail, run: link(`mailto:${profile.email}`, false) },
      { label: 'Open GitHub', hint: 'External', icon: FaGithub, run: link(profile.github) },
      { label: 'Open LinkedIn', hint: 'External', icon: FaLinkedinIn, run: link(profile.linkedin) },
    ]
  }, [])

  const list = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    if (open) { setQ(''); setIdx(0); setTimeout(() => input.current?.focus(), 50) }
  }, [open])

  const run = (item) => { if (!item) return; onClose(); setTimeout(item.run, 150) }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') run(list[idx])
    else if (e.key === 'Escape') onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[150] grid place-items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
          <motion.div className="glass w-full max-w-lg overflow-hidden rounded-2xl bg-panel/90 shadow-[0_0_60px_rgba(34,211,238,.15)]"
            initial={{ y: -20, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: -20, scale: 0.96 }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="h-5 w-5 text-cyan-400" />
              <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setIdx(0) }} onKeyDown={onKey}
                placeholder="Type a command or search…" className="w-full bg-transparent text-white placeholder-slate-500 outline-none" />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {list.length === 0 && <li className="px-4 py-6 text-center text-sm text-slate-400">No results</li>}
              {list.map((it, i) => (
                <li key={it.label}>
                  <button onMouseEnter={() => setIdx(i)} onClick={() => run(it)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${i === idx ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white' : 'text-slate-300'}`}>
                    <it.icon className="h-4 w-4 shrink-0 text-cyan-300" />
                    <span className="flex-1">{it.label}</span>
                    <span className="font-mono text-[11px] text-slate-400">{it.hint}</span>
                    {i === idx && <CornerDownLeft className="h-3.5 w-3.5 text-slate-400" />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
