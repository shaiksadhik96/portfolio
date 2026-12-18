import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, FileQuestion, Plane, Clapperboard, Usb, Globe, KeyRound, ArrowUpRight, HeartPulse, Network } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { Section, Heading, Tilt } from './Section'
import { projects, profile } from '../data'

const icons = { quiz: FileQuestion, travel: Plane, movie: Clapperboard, usb: Usb, portfolio: Globe, auth: KeyRound, health: HeartPulse, network: Network }
const filters = ['All', ...new Set(projects.map((p) => p.category))]

/** Locally generated cover art – no hotlinked images that can break. */
function Cover({ p }) {
  const Icon = icons[p.icon]
  const [a, b] = p.hue
  return (
    <div className="relative h-48 overflow-hidden" style={{ background: `linear-gradient(135deg, ${a}33, ${b}55 70%, #05060f)` }}>
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)', backgroundSize: '28px 28px' }} />
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full blur-3xl" style={{ background: a, opacity: 0.45 }} />
      <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full blur-3xl" style={{ background: b, opacity: 0.4 }} />
      <div className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-110">
        <div className="grid h-20 w-20 place-items-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md" style={{ boxShadow: `0 0 40px ${a}66` }}>
          <Icon className="h-9 w-9 text-white" />
        </div>
      </div>
      <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 font-mono text-[11px] text-white backdrop-blur">{p.category}</span>
      {p.live
        ? <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-1 font-mono text-[11px] text-emerald-200 backdrop-blur"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />Live</span>
        : <span className="absolute top-4 right-4 font-mono text-xs text-white/50">0{p.id}</span>}
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const list = projects.filter((p) => filter === 'All' || p.category === filter)

  return (
    <Section id="projects">
      <Heading eyebrow="my work" title="Featured" accent="Projects" />
      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className="relative rounded-full px-5 py-2 text-sm font-medium transition">
            {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />}
            <span className={`relative ${filter === f ? 'text-white' : 'text-slate-400 hover:text-white'}`}>{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article layout key={p.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}>
              <Tilt max={6} className="group glass flex h-full flex-col overflow-hidden rounded-3xl hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(34,211,238,.12)]">
                <Cover p={p} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-white">{p.title}</h3>
                  <p className="mb-3 font-mono text-xs text-cyan-300">{p.subtitle}</p>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
                  <div className="mb-5 flex flex-wrap gap-2">
                    {p.technologies.map((t) => <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">{t}</span>)}
                  </div>
                  <div className="flex gap-3">
                    {p.live ? (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-2.5 text-sm font-semibold text-white transition hover:brightness-110">
                        Live Demo <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/10 py-2.5 text-sm text-slate-400">Demo not hosted</span>
                    )}
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300">
                      <FaGithub className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </Tilt>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12 text-center">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium text-white transition hover:border-cyan-400/50">
          See more on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </Section>
  )
}
