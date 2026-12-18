import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div className="fixed inset-0 z-[200] grid place-items-center bg-ink"
      exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.6 }}>
      <div className="text-center font-mono">
        <motion.div className="gradient-text text-5xl font-bold" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          &lt;SS /&gt;
        </motion.div>
        <div className="mx-auto mt-6 h-0.5 w-56 overflow-hidden rounded bg-white/10">
          <motion.div className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500"
            initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
        </div>
        <p className="mt-3 text-xs tracking-[0.3em] text-cyan-300/70">INITIALIZING PORTFOLIO</p>
      </div>
    </motion.div>
  )
}
