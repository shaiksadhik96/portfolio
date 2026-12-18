import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { Section, Heading } from './Section'
import { experiences } from '../data'

export default function Experience() {
  return (
    <Section id="experience">
      <Heading eyebrow="career" title="Work" accent="Experience" />
      <div className="relative">
        <div className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-cyan-400 via-violet-500 to-transparent md:left-1/2" />
        {experiences.map((e, i) => {
          const left = i % 2 === 0
          return (
            <motion.div key={e.role + e.company} className={`relative mb-12 pl-14 md:w-1/2 md:pl-0 ${left ? 'md:pr-12' : 'md:ml-auto md:pl-12'}`}
              initial={{ opacity: 0, x: left ? -40 : 40, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
              <span className={`absolute top-6 left-5 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-ink ring-2 ${e.current ? 'ring-cyan-400 shadow-[0_0_25px_rgba(34,211,238,.7)]' : 'ring-violet-500/70'} ${left ? 'md:left-auto md:right-0 md:translate-x-1/2' : 'md:left-0'}`}>
                <Briefcase className={`h-4 w-4 ${e.current ? 'text-cyan-300' : 'text-violet-300'}`} />
              </span>
              <div className={`glass rounded-3xl p-6 transition hover:border-cyan-400/30 ${e.current ? 'glow-border' : ''}`}>
                <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xl font-bold text-white">{e.role}</h3>
                  {e.current && <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">Current</span>}
                </div>
                <p className="font-semibold text-cyan-300">{e.company}</p>
                <p className="mb-4 font-mono text-xs text-slate-400">{e.period}</p>
                {e.metric && (
                  <div className="mb-4 inline-flex items-baseline gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2">
                    <span className="gradient-text text-2xl font-bold">{e.metric.value}</span>
                    <span className="text-sm text-emerald-200">{e.metric.label}</span>
                  </div>
                )}
                <p className="mb-3 text-sm text-slate-300">{e.summary}</p>
                <ul className="mb-4 space-y-2">
                  {e.points.map((p) => <li key={p} className="text-sm leading-relaxed text-slate-400"><span className="mr-2 text-cyan-400">▹</span>{p}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {e.tags.map((t) => <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">{t}</span>)}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
