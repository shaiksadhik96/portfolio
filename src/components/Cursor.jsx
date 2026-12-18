import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/** Custom glowing cursor – only on devices with a fine pointer. */
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 220, damping: 22, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 22, mass: 0.4 })
  const fine = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

  useEffect(() => {
    if (!fine) return
    const m = (e) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', m)
    return () => window.removeEventListener('mousemove', m)
  }, [fine, x, y])

  if (!fine) return null
  return (
    <>
      <motion.div className="pointer-events-none fixed top-0 left-0 z-[100] h-9 w-9 rounded-full border border-cyan-400/60 mix-blend-screen"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }} />
      <motion.div className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }} />
    </>
  )
}
