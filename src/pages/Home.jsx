import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, PlayCircle, Quote, Send, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import Devices from '../components/Devices'
import StatsBar from '../components/StatsBar'
import SectionHeading from '../components/SectionHeading'
import Reveal, { stagger, item } from '../components/Reveal'
import { ServiceArt } from '../components/ProjectArt'
import ProjectArt from '../components/ProjectArt'
import Founder from '../components/Founder'
import TechIcon from '../components/TechIcon'
import CTA from '../components/CTA'
import { MAIN_SERVICES, PROJECTS, FOUNDER_SKILLS, HOME_TECH, PROCESS } from '../data'

function Hero() {
  return (
    <section className="relative overflow-hidden pt-[76px]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:px-8 lg:pt-14">
        <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10">
          <motion.div variants={item} className="eyebrow mb-5">Software Development Company</motion.div>
          <motion.h1 variants={item} className="text-4xl font-bold leading-[1.12] sm:text-5xl lg:text-[3.4rem]">
            We Build Digital Products That Move <span className="gold-text">Businesses Forward.</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-md text-base text-white/85 sm:text-lg">
            End-to-end software solutions for businesses, from mobile apps and web platforms to custom software and AI integrations.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-gold"><Send size={16} /> Let’s Discuss Your Project</Link>
            <Link to="/portfolio" className="btn-outline"><PlayCircle size={18} className="text-gold-300" /> View Our Work</Link>
          </motion.div>
          <motion.div variants={item} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/80 sm:text-sm">
            {['Scalable', 'Reliable', 'Secure', 'On-Time Delivery'].map((t) => <span key={t} className="flex items-center gap-1.5"><Check size={15} className="text-gold-400" />{t}</span>)}
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 70, scale: 0.92 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <Devices className="max-w-[620px]" />
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Our Services" noLine title="End-to-End Development Services"
        right={<Link to="/services" className="group inline-flex items-center gap-2 border-b border-gold-400 pb-1 text-sm">View All Services <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Link>} />
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MAIN_SERVICES.map((s) => (
          <motion.div key={s.title} variants={item}>
            <Link to="/services" className="card group flex h-full min-h-[190px] flex-col p-5">
              <div className="absolute -right-6 -top-2 h-[75%] w-[60%] opacity-90 transition-transform duration-700 group-hover:scale-110"><ServiceArt theme={s.theme} /></div>
              <s.icon className="relative h-9 w-9 text-gold-400" strokeWidth={1.4} />
              <h3 className="relative mt-3 max-w-[8.5rem] text-lg font-semibold leading-tight">{s.title}</h3>
              <p className="relative mt-auto pt-4 pr-8 text-xs text-white/75">{s.short}</p>
              <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-gold-grad text-black transition-transform group-hover:translate-x-1"><ArrowRight size={16} /></span>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function Featured() {
  const [page, setPage] = useState(0)
  const per = 6
  return (
    <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Our Work" noLine title="Featured Projects"
        right={<div className="flex gap-2">
          <button onClick={() => setPage(0)} aria-label="Previous" className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/40 text-gold-300 transition hover:bg-gold-400/10"><ChevronLeft size={16} /></button>
          <button onClick={() => setPage(1)} aria-label="Next" className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400 text-gold-300 transition hover:bg-gold-400/10"><ChevronRight size={16} /></button>
        </div>} />
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {PROJECTS.slice(0, per).map((p) => (
          <motion.div key={p.id} variants={item}>
            <Link to="/portfolio" className="card group block h-full">
              <div className="h-36 sm:h-40"><ProjectArt theme={p.theme} compact /></div>
              <div className="relative bg-black/50 p-3">
                <h3 className="text-sm font-semibold leading-tight">{p.title}</h3>
                <p className="mt-1 pr-7 text-[11px] text-white/70">{p.short}</p>
                <span className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-gold-grad text-black"><ArrowRight size={12} /></span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function Founders() {
  return (
    <section className="mx-auto mt-16 grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
      <Reveal x={-40}><Founder className="aspect-[16/11]" /></Reveal>
      <Reveal x={40}>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Meet the Founder</div>
        <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Trushant Raut</h2>
        <div className="mt-1 text-sm font-medium text-gold-300">CEO & Founder, Binary Bossess Software Solutions</div>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
          A full-stack developer and technology consultant with 13+ years of experience in building high-quality mobile and web solutions. I’m passionate about turning ideas into scalable products that create real business value.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {FOUNDER_SKILLS.map(({ icon: I, label }) => (
            <div key={label} className="group flex items-center gap-2.5 text-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-400/5 transition-all group-hover:bg-gold-400/20 group-hover:shadow-glow-sm"><I size={20} className="text-gold-400" /></span>
              <span className="leading-tight text-white/85">{label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

function TechRow() {
  return (
    <section className="mx-auto mt-16 grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_2fr] lg:px-8">
      <Reveal>
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Tech Stack</div>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Technologies We Work With</h2>
      </Reveal>
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-9">
        {HOME_TECH.map((t) => <motion.div key={t} variants={item}><TechIcon name={t} size="sm" /></motion.div>)}
      </motion.div>
    </section>
  )
}

function Process() {
  return (
    <section className="mx-auto mt-16 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
      <div>
        <SectionHeading eyebrow="Our Process" noLine title="A Simple & Transparent Process" />
        <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-5">
          <div className="absolute left-[8%] right-[8%] top-7 hidden border-t border-dashed border-gold-500/50 sm:block" />
          {PROCESS.map(({ icon: I, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.12} className="relative text-center sm:text-left">
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/70 bg-ink text-gold-300 shadow-glow-sm sm:mx-0">
                <I size={22} /><span className="absolute inset-0 rounded-full border border-gold-400/40 animate-ping [animation-duration:3s]" />
              </span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-xs text-white/70">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal x={40} className="lg:border-l lg:border-gold-500/25 lg:pl-8">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Clients Say</div>
        <div className="card mt-4 p-5 hover:!translate-y-0">
          <Quote className="h-8 w-8 fill-gold-400 text-gold-400" />
          <p className="mt-2 text-sm leading-relaxed text-white/90">Trushant and his team delivered a high-quality mobile app for us. Great communication, strong technical skills and on-time delivery.”</p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-grad font-bold text-black">N</span>
              <div className="leading-tight"><div className="text-sm font-semibold">Naseem Bunny</div><div className="text-xs text-white/60">Client, Delhi</div></div>
            </div>
            <div className="flex gap-0.5">{[0, 1, 2, 3, 4].map((i) => <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}><Star size={15} className="fill-gold-400 text-gold-400" /></motion.span>)}</div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Services />
      <Featured />
      <Founders />
      <TechRow />
      <Process />
      <CTA text="Let’s turn your idea into a powerful digital product." />
    </>
  )
}
