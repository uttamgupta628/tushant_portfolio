import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, CheckCircle2 } from 'lucide-react'
import { FiLayers, FiCode, FiSettings, FiBox, FiLink } from 'react-icons/fi'
import PageHero from '../components/PageHero'
import StatsBar from '../components/StatsBar'
import SectionHeading from '../components/SectionHeading'
import Reveal, { stagger, item } from '../components/Reveal'
import { ServiceArt } from '../components/ProjectArt'
import { Icon } from '../components/TechIcon'
import CTA from '../components/CTA'
import { MAIN_SERVICES, ADDITIONAL_SERVICES } from '../data'

const TAG_ICON = { ERP: FiBox, CRM: FiLink, Inventory: FiLayers, Workflow: FiCode, OpenAI: FiCode, APIs: FiLink, Automation: FiSettings }

function Tag({ name }) {
  const Fallback = TAG_ICON[name]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/30 bg-black/50 px-2.5 py-1.5 text-[11px] text-white/90 transition hover:border-gold-400 hover:bg-gold-400/10">
      {Fallback ? <Fallback size={13} className="text-gold-300" /> : <Icon name={name} className="h-3.5 w-3.5" />}{name}
    </span>
  )
}

export default function Services() {
  return (
    <>
      <PageHero crumb="Services" title="Our Services" text="End-to-end digital solutions to build, scale and transform your business."
        chips={[{ icon: BadgeCheck, label: 'Custom Development', check: true }, { icon: BadgeCheck, label: 'Scalable Solutions', check: true }, { icon: BadgeCheck, label: 'On-Time Delivery', check: true }]} />
      <StatsBar />

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What We Do" noLine title="Comprehensive Digital Development Services"
          right={<p className="max-w-sm border-gold-500/40 text-sm text-white/75 md:border-l md:pl-5">From idea to launch, we deliver high-performance, scalable and reliable digital solutions tailored to your business needs.</p>} />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid gap-5 md:grid-cols-2">
          {MAIN_SERVICES.map((s) => (
            <motion.div key={s.title} variants={item} className="card group grid min-h-[220px] grid-cols-[0.8fr_1.2fr] items-center gap-2 p-4">
              <div className="h-full min-h-[180px] transition-transform duration-700 group-hover:scale-110"><ServiceArt theme={s.theme} /></div>
              <div className="relative py-2 pr-10">
                <div className="flex items-start gap-3">
                  <s.icon className="mt-1 h-8 w-8 shrink-0 text-gold-400" strokeWidth={1.4} />
                  <h3 className="text-xl font-semibold leading-tight">{s.title}</h3>
                </div>
                <p className="mt-3 text-sm text-white/80">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">{s.tags.map((t) => <Tag key={t} name={t} />)}</div>
                <Link to="/contact" aria-label={`Discuss ${s.title}`} className="absolute bottom-1 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-gold-grad text-black transition-transform group-hover:translate-x-1"><ArrowRight size={17} /></Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="More Solutions" noLine title="Additional Services" />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ADDITIONAL_SERVICES.map(({ icon: I, label }) => (
            <motion.div key={label} variants={item} className="card group flex min-h-[110px] flex-col items-center justify-center gap-2.5 px-3 py-4 text-center text-sm">
              <I className="h-8 w-8 text-gold-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" strokeWidth={1.4} />
              <span className="text-white/90">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <CTA title="Have a Project in Mind?" text="Let’s discuss your requirements and build something great together." bullets={['Free Consultation', 'Requirement Analysis', 'Solution & Cost Estimation']} button="Let’s Discuss Your Project" />
    </>
  )
}
