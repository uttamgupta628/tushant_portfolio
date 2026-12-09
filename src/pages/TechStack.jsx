import { motion } from 'framer-motion'
import { Code2, Layers, ShieldCheck } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal, { stagger, item } from '../components/Reveal'
import TechIcon from '../components/TechIcon'
import CTA from '../components/CTA'
import { STACK_CATEGORIES, COMBOS } from '../data'

function Group({ icon: I, title, desc, items, cols }) {
  return (
    <motion.div variants={item} className="card group p-5">
      <div className="flex items-start gap-4">
        <I className="h-11 w-11 shrink-0 text-gold-400 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.3} />
        <div><h3 className="text-lg font-semibold leading-tight">{title}</h3><p className="mt-1.5 text-sm text-white/75">{desc}</p></div>
      </div>
      <div className={`mt-5 grid gap-2 ${cols}`}>{items.map((t) => <TechIcon key={t} name={t} size="sm" />)}</div>
    </motion.div>
  )
}

export default function TechStack() {
  return (
    <>
      <PageHero crumb="Tech Stack" eyebrow="Our Technology Stack" title="Modern Technologies" gold="We Work With"
        text="A powerful and proven set of technologies to build scalable, secure and high-performance digital products."
        chips={[{ icon: Code2, label: 'Modern & Reliable' }, { icon: Layers, label: 'Scalable & Flexible' }, { icon: ShieldCheck, label: 'Production Ready' }]} />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Technologies" title="Our Complete Tech Stack" right={<p className="max-w-xs border-gold-500/40 text-sm text-white/75 md:border-l md:pl-5">A comprehensive technology ecosystem to deliver end-to-end digital solutions.</p>} />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STACK_CATEGORIES.map((c) => <Group key={c.title} {...c} cols="grid-cols-3 sm:grid-cols-5 md:grid-cols-3 xl:grid-cols-5" />)}
        </motion.div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Preferred Stacks" title="Technology Combinations We Recommend" />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid gap-5 md:grid-cols-3">
          {COMBOS.map((c) => <Group key={c.title} {...c} cols="grid-cols-3 sm:grid-cols-4 md:grid-cols-3 xl:grid-cols-4" />)}
        </motion.div>
      </section>

      <CTA title="Not Sure Which Stack Is Right for You?" text="Tell us about your idea, and we’ll recommend the best technology stack based on your goals, budget and timeline." button="Get a Free Consultation" />
    </>
  )
}
