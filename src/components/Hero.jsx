import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { Magnetic } from './Section'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data'

function Typewriter({ words }) {
  const [i, setI] = useState(0), [text, setText] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const word = words[i]
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1))
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1200)
      } else {
        setText(word.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDel(false); setI((i + 1) % words.length) }
      }
    }, del ? 40 : 85)
    return () => clearTimeout(t)
  }, [text, del, i, words])
  return <span className="cursor-blink gradient-text">{text}</span>
}

const fade = (d) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: 1.7 + d, duration: 0.7 } })

export default function Hero() {
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 600], [0, 60])

  return (
    <section id="home" className="relative flex min-h-screen items-center px-5 pt-28 pb-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p {...fade(0)} className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Open to opportunities
          </motion.p>
          <motion.p {...fade(0.1)} className="mb-2 font-mono text-cyan-400">&gt; Hello, I'm</motion.p>
          <motion.h1 {...fade(0.2)} className="text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-7xl">
            Shaik <span className="gradient-text">Sadhik</span>
          </motion.h1>
          <motion.h2 {...fade(0.3)} className="mt-5 h-10 font-mono text-xl font-medium sm:text-3xl">
            <Typewriter words={profile.roles} />
          </motion.h2>
          <motion.p {...fade(0.4)} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-400 lg:mx-0">
            {profile.tagline} {profile.bio}
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Magnetic>
              <a href="#experience" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(34,211,238,.35)] transition hover:brightness-110">
                View Experience <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download="Sadhik_Shaik_Resume.pdf" className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white transition hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(34,211,238,.25)]">
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl px-3 py-3.5 font-semibold text-slate-300 transition hover:text-cyan-300">
                <Mail className="h-4 w-4" /> Contact Me
              </a>
            </Magnetic>
          </motion.div>
          <motion.div {...fade(0.6)} className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
            {[[FaGithub, profile.github, 'GitHub'], [FaLinkedinIn, profile.linkedin, 'LinkedIn'], [Mail, `mailto:${profile.email}`, 'Email']].map(([Icon, href, label]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="glass grid h-11 w-11 place-items-center rounded-xl text-slate-300 transition hover:-translate-y-1 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,.4)]">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div className="relative order-1 mx-auto w-72 sm:w-80 lg:order-2 lg:w-full lg:max-w-sm" style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, duration: 0.9 }}>
          <div className="absolute -inset-6 animate-pulse rounded-[2.5rem] bg-gradient-to-tr from-cyan-500/30 via-violet-500/30 to-pink-500/30 blur-3xl" />
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glow-border scanlines relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-panel">
            <img src={profile.photo} alt="Portrait of Shaik Sadhik" width="900" height="1000" fetchPriority="high" className="h-full w-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 glass rounded-xl px-4 py-3 font-mono text-xs">
              <span className="text-cyan-300"># whoami</span><br /><span className="text-white">sadhik -- software engineer, cybersecurity enthusiast</span>
            </div>
          </motion.div>
          {[['React', '-left-6 top-10', 0], ['Node.js', '-right-6 top-24', 1], ['VAPT', '-left-4 bottom-28', 2], ['Python', '-right-5 bottom-16', 3]].map(([t, pos, d]) => (
            <motion.span key={t} className={`glass absolute ${pos} rounded-lg px-3 py-1.5 font-mono text-xs text-cyan-200 shadow-lg`}
              animate={{ y: [0, -10, 0] }} transition={{ duration: 4 + d, repeat: Infinity, ease: 'easeInOut', delay: d * 0.4 }}>{t}</motion.span>
          ))}
        </motion.div>
      </div>

      <motion.a href="#about" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
        animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <div className="flex h-10 w-6 justify-center rounded-full border border-slate-500 pt-2"><div className="h-2 w-1 rounded bg-cyan-400" /></div>
      </motion.a>
    </section>
  )
}
