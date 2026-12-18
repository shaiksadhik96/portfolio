import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative px-5 py-24 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

const wordV = { hidden: { y: '110%' }, show: (i) => ({ y: 0, transition: { duration: 0.6, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] } }) }

export function Heading({ eyebrow, title, accent }) {
  const words = [...title.split(' ').map((w) => [w, false]), ...accent.split(' ').map((w) => [w, true])]
  // The observer must watch the (unclipped) wrapper, not the words that sit inside overflow-hidden masks.
  return (
    <motion.div className="mb-14 text-center" initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
      <motion.p className="mb-3 font-mono text-sm tracking-[0.3em] text-cyan-400 uppercase"
        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>// {eyebrow}</motion.p>
      <h2 className="text-4xl font-bold text-white sm:text-5xl" aria-label={`${title} ${accent}`}>
        {words.map(([w, acc], i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 align-bottom" aria-hidden="true">
            <motion.span className={`inline-block ${acc ? 'gradient-text' : ''}`} variants={wordV} custom={i}>{w}</motion.span>
            {i < words.length - 1 && '\u00A0'}
          </span>
        ))}
      </h2>
      <motion.div className="mx-auto mt-5 h-1 w-20 origin-left rounded bg-gradient-to-r from-cyan-400 to-violet-500"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.3 } } }} />
    </motion.div>
  )
}

/** Wrapper that gently pulls its child toward the cursor. */
export function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  return (
    <motion.div ref={ref} className="inline-block" style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </motion.div>
  )
}

/** 3D-tilt card that follows the mouse. */
export function Tilt({ children, className = '', max = 8 }) {
  const onMove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-4px)`
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }
  const reset = (e) => { e.currentTarget.style.transform = '' }
  return (
    <div onMouseMove={onMove} onMouseLeave={reset}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}>
      {children}
    </div>
  )
}
