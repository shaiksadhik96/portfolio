import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, LayoutTemplate, FlaskConical, Server, ShieldCheck } from 'lucide-react'
import { Section, Heading } from './Section'
import { stats, education, highlights } from '../data'

const icons = { layout: LayoutTemplate, test: FlaskConical, server: Server, shield: ShieldCheck }

function Counter({ value, decimals, suffix }) {
  const ref = useRef(null), inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf, start
    const tick = (t) => {
      start ??= t
      const p = Math.min((t - start) / 1400, 1)
      setN(value * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>
}

const rise = (i = 0) => ({ initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6, delay: i * 0.1 } })

export default function About() {
  return (
    <Section id="about">
      <Heading eyebrow="about me" title="Who" accent="I Am" />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <motion.div {...rise()} className="glass rounded-3xl p-8">
          <p className="text-lg leading-relaxed text-slate-300">
            I'm a <span className="font-semibold text-cyan-300">Software Engineer Intern at RealPage</span> and a final-year B.Tech CSE (Cybersecurity)
            student. I build Angular and React interfaces, REST APIs and automated test suites, and I care about the quality and security of everything I ship.
          </p>
          <p className="mt-4 leading-relaxed text-slate-400">
            At RealPage I focus on unit and integration testing, helping raise code coverage above 80%. My cybersecurity training (VAPT, networking and
            Wireshark) shapes how I design and review code, so features are both reliable and safe.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => {
              const Icon = icons[h.icon]
              return (
                <motion.div key={h.title} {...rise(i * 0.5)} className="rounded-2xl border border-white/5 bg-white/[.02] p-4 transition hover:border-cyan-400/30">
                  <div className="mb-2 flex items-center gap-2.5"><Icon className="h-5 w-5 text-cyan-300" /><h3 className="font-semibold text-white">{h.title}</h3></div>
                  <p className="text-sm leading-relaxed text-slate-400">{h.text}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.div {...rise(1)} className="glass rounded-3xl p-6">
            <div className="mb-4 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300"><GraduationCap /></span><h3 className="font-bold text-white">Education</h3></div>
            <p className="font-semibold text-white">{education.degree}</p>
            <p className="text-sm text-cyan-300">{education.specialization}</p>
            <p className="mt-1 text-sm text-slate-400">{education.school}, {education.location}</p>
            <p className="text-sm text-slate-400">{education.period}</p>
            <p className="mt-3 inline-block rounded-full bg-violet-500/15 px-3 py-1 font-mono text-xs text-violet-300">CGPA {education.gpa}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {education.coursework.map((c) => <span key={c} className="rounded-md bg-white/5 px-2 py-1 font-mono text-[10px] text-slate-300">{c}</span>)}
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div key={s.label} {...rise(i * 0.5)} className="glass rounded-2xl p-5 text-center">
                <div className="gradient-text text-3xl font-bold"><Counter {...s} /></div>
                <p className="mt-1 text-xs text-slate-400">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
