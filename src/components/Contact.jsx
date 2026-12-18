import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Send, CheckCircle2, ArrowUpRight, MapPin, Download, Loader2, AlertCircle } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { Section, Heading } from './Section'
import { profile } from '../data'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT // optional Formspree/Getform URL; falls back to mailto

const info = [
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: 'sadhik-shaik', href: profile.linkedin },
  { icon: FaGithub, label: 'GitHub', value: 'shaiksadhik96', href: profile.github },
  { icon: Download, label: 'Resume', value: 'Download PDF', href: profile.resume, download: true },
  { icon: MapPin, label: 'Location', value: 'Hyderabad, India' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters'
    return e
  }

  const reset = () => setTimeout(() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }) }, 4500)

  // With VITE_FORM_ENDPOINT set the message is posted directly; otherwise the visitor's mail app opens pre-filled.
  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) return
    if (ENDPOINT) {
      setStatus('sending')
      try {
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(form) })
        if (!res.ok) throw new Error('failed')
        setStatus('sent'); reset()
      } catch { setStatus('error'); setTimeout(() => setStatus('idle'), 4500) }
      return
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('sent'); reset()
  }

  const field = (k) => ({
    value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }),
    className: `w-full rounded-xl border bg-white/[.03] px-4 py-3 text-white placeholder-slate-600 outline-none transition focus:bg-white/[.06] ${errors[k] ? 'border-pink-500/60' : 'border-white/10 focus:border-cyan-400/60 focus:shadow-[0_0_20px_rgba(34,211,238,.15)]'}`,
  })

  return (
    <Section id="contact">
      <Heading eyebrow="get in touch" title="Let's" accent="Connect" />
      <motion.div className="glass grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[.9fr_1.1fr]"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <div>
          <h3 className="text-2xl font-bold text-white">Have a project or opportunity in mind?</h3>
          <p className="mt-3 text-slate-400">I'm open to internships, full-time roles and freelance work. Drop a message and I'll get back to you soon.</p>
          <ul className="mt-8 space-y-4">
            {info.map(({ icon: Icon, label, value, href, download }) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-violet-500/15 text-cyan-300"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-mono text-xs text-slate-400">{label}</span><span className="block truncate text-slate-200">{value}</span></span>
                  {href && <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-cyan-300" />}
                </>
              )
              return (
                <li key={label}>
                  {href ? <a href={href} download={download ? 'Sadhik_Shaik_Resume.pdf' : undefined} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-4">{body}</a>
                    : <div className="flex items-center gap-4">{body}</div>}
                </li>
              )
            })}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="space-y-5">
          {[['name', 'Name', 'text', 'Your name'], ['email', 'Email', 'email', 'you@example.com']].map(([k, l, t, ph]) => (
            <div key={k}>
              <label htmlFor={k} className="mb-2 block text-sm font-medium text-slate-300">{l}</label>
              <input id={k} type={t} placeholder={ph} {...field(k)} />
              {errors[k] && <p className="mt-1.5 text-xs text-pink-400">{errors[k]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">Message</label>
            <textarea id="message" rows={5} placeholder="Tell me about your project…" {...field('message')} />
            {errors.message && <p className="mt-1.5 text-xs text-pink-400">{errors.message}</p>}
          </div>
          <motion.button type="submit" disabled={status === 'sending'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(34,211,238,.3)]">
            {status === 'sending' ? <><Loader2 className="h-5 w-5 animate-spin" /> Sending…</>
              : status === 'sent' ? <><CheckCircle2 className="h-5 w-5" /> {ENDPOINT ? 'Message sent – thank you!' : 'Opening your mail app…'}</>
              : status === 'error' ? <><AlertCircle className="h-5 w-5" /> Failed – please email me directly</>
              : <><Send className="h-5 w-5" /> Send Message</>}
          </motion.button>
        </form>
      </motion.div>
    </Section>
  )
}
