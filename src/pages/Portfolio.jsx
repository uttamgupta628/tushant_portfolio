import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Layers, Code2, Users, ShieldCheck, Smartphone, Monitor, ShoppingCart, Building2, HeartPulse, LayoutGrid, Globe } from 'lucide-react'
import { FaAndroid, FaApple } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import Counter from '../components/Counter'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ProjectArt from '../components/ProjectArt'
import CTA from '../components/CTA'
import { PROJECTS, FILTERS } from '../data'

const FILTER_ICON = { 'All Projects': LayoutGrid, 'Mobile Apps': Smartphone, 'Web Apps / Websites': Monitor, 'E-Commerce': ShoppingCart, 'Real Estate': Building2, Healthcare: HeartPulse }
const BADGE_ICON = { 'Mobile App': Smartphone, 'Real Estate App': Building2, 'E-Commerce App': ShoppingCart, Website: Monitor }

function Platform({ name }) {
  const I = name === 'Android' ? FaAndroid : name === 'iOS' ? FaApple : Globe
  const c = name === 'Android' ? 'text-emerald-400' : 'text-white'
  return <span className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/25 bg-white/[0.04] px-3 py-1.5 text-xs"><I className={c} size={14} />{name}{name === 'Website' && <ExternalLink size={12} className="text-white/60" />}</span>
}

const HIGHLIGHTS = [
  { icon: Code2, v: 174, s: '+', l: 'Projects Delivered' },
  { icon: Users, v: 50, s: '+', l: 'Global Clients' },
  { icon: Layers, v: 10, s: '+', l: 'Industries Served' },
  { icon: Globe, v: 10, s: '', l: 'Countries' },
]

export default function Portfolio() {
  const [filter, setFilter] = useState('All Projects')
  const list = filter === 'All Projects' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter)

  return (
    <>
      <PageHero crumb="Portfolio" title="Our " gold="Portfolio" text="A collection of digital products we’ve built for startups, businesses and enterprises across different industries."
        chips={[{ icon: Layers, label: 'Real Projects' }, { icon: Code2, label: 'End-to-End Development' }, { icon: Users, label: 'Diverse Industries' }, { icon: ShieldCheck, label: 'Proven Results' }]} />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap gap-3">
          {FILTERS.map((f) => {
            const I = FILTER_ICON[f]; const active = f === filter
            return (
              <button key={f} onClick={() => setFilter(f)} className={`relative inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${active ? 'border-transparent font-semibold text-black' : 'border-gold-500/40 bg-black/40 text-white/90 hover:border-gold-400'}`}>
                {active && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-gold-grad shadow-glow-sm" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative flex items-center gap-2"><I size={16} />{f}</span>
              </button>
            )
          })}
        </Reveal>

        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => {
              const B = BADGE_ICON[p.badge] ?? Smartphone
              return (
                <motion.article key={p.id} layout initial={{ opacity: 0, scale: 0.92, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.45 }} className="card group flex flex-col">
                  <div className="relative">
                    <ProjectArt theme={p.theme} />
                    <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-gold-400/60 bg-black/70 px-3 py-1 text-xs backdrop-blur"><B size={13} className="text-gold-300" />{p.badge}</span>
                  </div>
                  <div className="flex flex-1 flex-col bg-black/60 p-5">
                    <h3 className="text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-white/75">{p.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">{p.platforms.map((pl) => <Platform key={pl} name={pl} />)}</div>
                      <Link to="/contact" aria-label={`Build something like ${p.title}`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-grad text-black transition-transform group-hover:translate-x-1"><ArrowRight size={17} /></Link>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
        {list.length === 0 && <p className="py-16 text-center text-white/60">No projects in this category yet.</p>}
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Impact & Results" noLine title="Project Highlights" right={<p className="max-w-sm text-sm text-white/80">Delivering real business value through technology, design and a user-first approach.</p>} />
        <Reveal className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: I, v, s, l }, i) => (
            <div key={l} className={`flex items-center gap-4 ${i ? 'md:border-l md:border-gold-500/25 md:pl-6' : ''}`}>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-400/10 text-gold-400"><I size={28} strokeWidth={1.4} /></span>
              <div><div className="text-2xl font-bold"><Counter value={v} suffix={s} /></div><div className="text-sm text-white/80">{l}</div></div>
            </div>
          ))}
        </Reveal>
      </section>

      <CTA title="Have a Similar Project?" text="Let’s turn your idea into a successful digital product." bullets={['Product Consultation', 'Technical Planning', 'End-to-End Development']} button="Start Your Project Today" />
    </>
  )
}
