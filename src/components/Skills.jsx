import { motion } from 'framer-motion'
import { Code2, LayoutTemplate, Server, Database, ShieldCheck, Wrench, Users } from 'lucide-react'
import { FaJava, FaAws, FaNetworkWired, FaShieldAlt, FaFireAlt, FaServer, FaBug, FaCodeBranch, FaUsers, FaCloud } from 'react-icons/fa'
import { SiReact, SiAngular, SiNodedotjs, SiMongodb, SiMysql, SiPython, SiJavascript, SiGit, SiGithub, SiPostman, SiWireshark, SiLinux } from 'react-icons/si'
import { VscAzureDevops } from 'react-icons/vsc'
import { Section, Heading, Tilt } from './Section'
import { skillGroups, marqueeTech } from '../data'

const techIcons = {
  React: SiReact, Angular: SiAngular, 'Node.js / Express': SiNodedotjs, MongoDB: SiMongodb, MySQL: SiMysql, Java: FaJava, Python: SiPython,
  JavaScript: SiJavascript, AWS: FaAws, 'Oracle Cloud Infrastructure (OCI)': FaCloud, 'Azure DevOps': VscAzureDevops, Git: SiGit, GitHub: SiGithub,
  Postman: SiPostman, Wireshark: SiWireshark, 'Operating Systems': SiLinux, 'TCP/IP': FaNetworkWired, 'IDS/IPS': FaShieldAlt, Firewalls: FaFireAlt,
  'SIEM Fundamentals': FaServer, VAPT: FaBug, 'Version Control': FaCodeBranch, 'Pull Requests': FaCodeBranch, 'Client Interaction': FaUsers, Teamwork: FaUsers,
}
const icons = { code: Code2, layout: LayoutTemplate, server: Server, db: Database, shield: ShieldCheck, tool: Wrench, users: Users }

export default function Skills() {
  const loop = [...marqueeTech, ...marqueeTech]
  return (
    <Section id="skills">
      <Heading eyebrow="tech stack" title="Skills &" accent="Technologies" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => {
          const Icon = icons[g.icon]
          return (
            <motion.div key={g.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay: gi * 0.08 }}>
              <Tilt className="glass h-full rounded-3xl p-6 hover:border-white/20">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: `${g.color}1f`, color: g.color, boxShadow: `0 0 24px ${g.color}33` }}><Icon /></span>
                  <h3 className="text-lg font-bold text-white">{g.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {g.items.map((name, i) => (
                    <motion.li key={name} className="flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-sm text-slate-200"
                      style={{ borderColor: `${g.color}40`, background: `${g.color}12` }}
                      initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.15 + i * 0.05 }} whileHover={{ y: -2, borderColor: g.color }}>
                      {(() => { const T = techIcons[name]; return T ? <T className="h-4 w-4 shrink-0" style={{ color: g.color }} aria-hidden="true" /> : null })()}
                      {name}
                    </motion.li>
                  ))}
                </ul>
              </Tilt>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-16 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee flex w-max gap-4">
          {loop.map((t, i) => <span key={i} className="glass rounded-full px-5 py-2 font-mono text-sm whitespace-nowrap text-cyan-200">{t}</span>)}
        </div>
      </div>
    </Section>
  )
}
