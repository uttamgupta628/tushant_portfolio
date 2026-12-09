import { motion } from 'framer-motion'
import { Rocket, Target } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal, { stagger, item } from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Counter from '../components/Counter'
import Founder from '../components/Founder'
import TechIcon from '../components/TechIcon'
import { WaveLines } from '../components/CTA'
import CTA from '../components/CTA'
import { STATS, FOUNDER_SKILLS, HIGHLIGHTS, ABOUT_TECH } from '../data'

function Office() {
  const mask = 'radial-gradient(ellipse 75% 75% at 50% 50%, #000 60%, transparent 100%)'
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <motion.img src="/images/about-office.jpg" alt="Binary Bossess office" className="w-full" style={{ WebkitMaskImage: mask, maskImage: mask }}
        animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} draggable={false} />
    </div>
  )
}

export default function About() {
  return (
    <>
      <PageHero crumb="About Us" eyebrow="About Binary Bossess" title="Building Digital" gold="Solutions Since 2012"
        text="Binary Bossess Software Solutions is a technology company focused on building high-quality, scalable and user-centric digital products for businesses across industries."
        right={<Office />}>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          {STATS.map(({ icon: I, value, suffix, label }) => (
            <div key={label} className="flex items-center gap-2.5"><I className="h-7 w-7 text-gold-400" strokeWidth={1.4} /><div className="leading-tight"><div className="text-lg font-bold"><Counter value={value} suffix={suffix} /></div><div className="text-[11px] text-white/75">{label}</div></div></div>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <Reveal x={-40}><Founder className="aspect-[4/3]" /></Reveal>
        <Reveal x={40}>
          <div className="eyebrow">Meet the Founder</div>
          <h2 className="mt-3 text-4xl font-bold">Trushant Raut</h2>
          <div className="mt-1 font-medium text-gold-300">CEO & Founder, Binary Bossess Software Solutions</div>
          <p className="mt-4 max-w-xl text-white/85">A full-stack developer and technology consultant with 13+ years of experience in building high-quality mobile and web solutions. I’m passionate about turning ideas into scalable products that create real business value.</p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {FOUNDER_SKILLS.map(({ icon: I, label }) => (
              <div key={label} className="group text-center text-sm">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/40 bg-gold-400/5 transition-all group-hover:-translate-y-1 group-hover:shadow-glow-sm"><I size={24} className="text-gold-400" /></span>
                <span className="mt-2 block text-white/85">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-14 grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {[{ icon: Target, t: 'Our Vision', d: 'To be a trusted global technology partner, known for building innovative and impactful digital solutions.' },
          { icon: Rocket, t: 'Our Mission', d: 'To help businesses grow through reliable, scalable and technology-driven solutions with a focus on quality, transparency and long-term partnerships.' }].map((c, i) => (
          <Reveal key={c.t} delay={i * 0.12}>
            <div className="card group relative flex h-full items-center gap-5 p-7">
              <WaveLines className="opacity-60" />
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold-400/60 text-gold-300 transition-transform duration-500 group-hover:rotate-12 group-hover:shadow-glow-sm"><c.icon size={30} strokeWidth={1.4} /></span>
              <div className="relative"><h3 className="text-2xl font-semibold">{c.t}</h3><p className="mt-2 text-sm text-white/80">{c.d}</p></div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Choose Us" title="Our Key Highlights" />
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {HIGHLIGHTS.map(({ icon: I, label }) => (
            <motion.div key={label} variants={item} className="card group flex min-h-[120px] flex-col items-center justify-center gap-3 p-4 text-center text-sm">
              <I className="h-9 w-9 text-gold-400 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6" strokeWidth={1.3} />{label}
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.6fr] lg:px-8">
        <Reveal>
          <div className="eyebrow">What We Work With</div>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Technologies & Platforms</h2>
          <p className="mt-3 max-w-xs text-white/75">A modern and versatile tech stack to build powerful, secure and scalable products.</p>
        </Reveal>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {ABOUT_TECH.map((t) => <motion.div key={t} variants={item}><TechIcon name={t} size="sm" /></motion.div>)}
          <motion.div variants={item} className="flex min-h-[64px] items-center justify-center rounded-xl border border-gold-500/30 bg-white/[0.03] text-xs text-gold-300">+ More</motion.div>
        </motion.div>
      </section>

      <CTA title="Let’s Build Something" gold="Great Together" text="Have an idea, project or business requirement? Let’s discuss how we can turn it into a successful digital product." button="Let’s Discuss Your Project" />
    </>
  )
}
