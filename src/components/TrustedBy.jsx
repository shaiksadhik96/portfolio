import { motion } from 'framer-motion'
import { trustedBy } from '../data'

export default function TrustedBy() {
  return (
    <motion.div className="relative px-5 pb-6 sm:px-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
      <div className="mx-auto max-w-6xl border-y border-white/5 py-6">
        <p className="mb-4 text-center font-mono text-[11px] tracking-[0.3em] text-slate-400 uppercase">Experience &amp; learning across</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {trustedBy.map((n) => (
            <li key={n} className="text-lg font-semibold tracking-tight text-slate-400 transition hover:text-cyan-300">{n}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
