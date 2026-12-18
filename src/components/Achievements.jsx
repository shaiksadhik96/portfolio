import { motion } from 'framer-motion'
import { Trophy, Award, ShieldCheck, Cloud, Terminal, Code2 } from 'lucide-react'
import { Section, Heading, Tilt } from './Section'
import { award, certifications, profile } from '../data'

const certIcons = [Cloud, ShieldCheck, Terminal, Code2, Code2]
const rise = (i = 0) => ({ initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6, delay: i * 0.1 } })

export default function Achievements() {
  return (
    <Section id="achievements">
      <Heading eyebrow="recognition" title="Achievements &" accent="Certifications" />
      <div className="grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <motion.div {...rise()}>
          <Tilt>
            <div className="glass glow-border relative overflow-hidden rounded-3xl p-3">
              <img src={profile.awardPhoto} alt="Shaik Sadhik holding the RealPage Campus to Corporate Benchmark Award trophy and certificate" loading="lazy" width="900" height="1200"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_30%]" />
              <span className="absolute top-6 left-6 inline-flex items-center gap-1.5 rounded-full bg-amber-400/90 px-3 py-1 font-mono text-[11px] font-bold text-black"><Trophy className="h-3.5 w-3.5" /> 2026</span>
            </div>
          </Tilt>
        </motion.div>

        <div className="space-y-6">
          <motion.div {...rise(1)} className="glass relative overflow-hidden rounded-3xl p-7">
            <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-amber-300 to-pink-500" />
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-amber-400/10 text-amber-300"><Trophy /></span>
              <div><h3 className="text-xl font-bold text-white">{award.title}</h3><p className="font-mono text-xs text-cyan-300">{award.org} · {award.program}</p></div>
            </div>
            <p className="leading-relaxed text-slate-300">{award.text}</p>
            <p className="mt-3 text-sm text-slate-400">Presented at RealPage as a Certificate of Excellence from the Campus to Corporate program leadership.</p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c, i) => {
              const Icon = certIcons[i] || Award
              return (
                <motion.div key={c.name} {...rise(i * 0.5 + 2)} className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan-400/30 sm:odd:last:col-span-2">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-cyan-300"><Icon className="h-5 w-5" /></span>
                  <p className="font-semibold text-white">{c.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{c.issuer}{c.year ? ` · ${c.year}` : ''}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}
