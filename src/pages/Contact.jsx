import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, CheckCircle2, ChevronDown, Handshake, Layers, Mail, MapPin, MessageSquare, Phone, Send, ShieldCheck, User, Zap } from 'lucide-react'
import { FaLinkedinIn, FaGithub, FaYoutube } from 'react-icons/fa'
import PageHero from '../components/PageHero'
import Devices from '../components/Devices'
import Reveal from '../components/Reveal'
import CTA from '../components/CTA'
import { PROJECT_TYPES } from '../data'

const INFO = [
  { icon: Phone, label: 'Phone', value: '+91 7020690949', href: 'tel:+917020690949' },
  { icon: Mail, label: 'Email', value: 'trushant@binarybossess.com', href: 'mailto:trushant@binarybossess.com' },
  { icon: MapPin, label: 'Location', value: 'Nagpur, Maharashtra, India' },
]
const PERKS = [
  { icon: Zap, t: 'Quick Response', d: 'We reply within 24 hours' },
  { icon: Handshake, t: 'Project Consultation', d: 'Discuss ideas & get guidance' },
  { icon: Layers, t: 'Solution & Timeline', d: 'Get a clear plan & estimate' },
  { icon: ShieldCheck, t: 'Confidentiality', d: 'Your idea is 100% safe with us' },
]

const SOCIALS = [
  { icon: FaLinkedinIn, label: 'LinkedIn', href: 'https://www.linkedin.com/in/trushant-raut-02790269' },
  { icon: () => <span className="text-xl font-extrabold leading-none">up</span>, label: 'Upwork', href: 'https://www.upwork.com/freelancers/~018a069693862d5517' },
  { icon: FaGithub, label: 'GitHub', href: '#' },
  { icon: FaYoutube, label: 'YouTube', href: '#' },
]

function Field({ icon: I, children }) {
  return <div className="relative"><I size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-400" />{children}</div>
}

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', type: '', details: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    // Demo only: swap for a real endpoint (Formspree, EmailJS, your Express API, ...)
    const body = encodeURIComponent(`Name: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nType: ${f.type}\n\n${f.details}`)
    window.open(`mailto:trushant@binarybossess.com?subject=${encodeURIComponent('New project enquiry')}&body=${body}`, '_self')
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <>
      <PageHero right={<Devices src="/images/contact-hero.jpg" />} crumb="Contact" title="Get in Touch" gold="With Us" text="Have a project in mind? Want to discuss your idea or need a technology partner? We’d love to hear from you."
        chips={[{ icon: BadgeCheck, label: 'Project Discussion', check: true }, { icon: BadgeCheck, label: 'Free Consultation', check: true }, { icon: BadgeCheck, label: 'Cost Estimation', check: true }]} />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:px-8">
        <Reveal x={-30}>
          <h2 className="eyebrow !text-2xl !font-semibold !normal-case !tracking-normal !text-white">Contact Information</h2>
          <div className="mt-5 divide-y divide-gold-500/20">
            {INFO.map(({ icon: I, label, value, href }) => (
              <div key={label} className="group flex items-center gap-4 py-3.5">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold-500/50 bg-gold-400/5 text-gold-400 transition-all group-hover:bg-gold-400/20 group-hover:shadow-glow-sm"><I size={24} strokeWidth={1.5} /></span>
                <div><div className="font-semibold">{label}</div>{href ? <a href={href} className="text-white/85 hover:text-gold-300">{value}</a> : <div className="text-white/85">{value}</div>}</div>
              </div>
            ))}
          </div>
          <h3 className="mt-6 text-xl font-semibold">Connect With Us</h3>
          <div className="mt-4 flex gap-3">
            {SOCIALS.map(({ icon: I, label, href }) => {
              const external = href !== '#'
              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-14 w-14 items-center justify-center rounded-xl border border-gold-500/40 bg-white/[0.03] text-white transition-all hover:-translate-y-1.5 hover:border-gold-400 hover:text-gold-300 hover:shadow-glow-sm"
                >
                  <I size={24} />
                </a>
              )
            })}
          </div>
          <div className="relative mt-6 h-40 overflow-hidden rounded-2xl border border-gold-500/50 bg-[#0d1117]">
            <div className="absolute inset-0 opacity-50 [background:repeating-linear-gradient(35deg,transparent_0_38px,rgba(255,255,255,.06)_38px_40px),repeating-linear-gradient(-55deg,transparent_0_52px,rgba(255,255,255,.05)_52px_54px)]" />
            <div className="absolute left-0 top-[62%] h-1 w-full -rotate-6 bg-gold-500/60" />
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-gold-500/60 bg-black/80 px-4 py-2 text-sm">
              <motion.span animate={{ y: [0, -6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><MapPin className="fill-gold-400 text-black" size={30} /></motion.span>
              Nagpur, Maharashtra, India
            </div>
          </div>
        </Reveal>

        <Reveal x={30}>
          <form onSubmit={submit} className="card hover:!translate-y-0 p-6 sm:p-8">
            <h2 className="text-3xl font-semibold italic">Send Us a Message</h2>
            <p className="mt-1 text-white/80">Share your requirements and we’ll get back to you soon.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field icon={User}><input required className="input !pl-12" placeholder="Your Name *" value={f.name} onChange={set('name')} /></Field>
              <Field icon={Mail}><input required type="email" className="input !pl-12" placeholder="Your Email *" value={f.email} onChange={set('email')} /></Field>
              <Field icon={Phone}><input className="input !pl-12" placeholder="Phone Number" value={f.phone} onChange={set('phone')} /></Field>
              <Field icon={Layers}>
                <select required className="input !pl-12 appearance-none" value={f.type} onChange={set('type')}>
                  <option value="" disabled className="bg-black">Project Type *</option>
                  {PROJECT_TYPES.map((t) => <option key={t} className="bg-black">{t}</option>)}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
              </Field>
            </div>
            <div className="relative mt-4">
              <MessageSquare size={18} className="pointer-events-none absolute left-4 top-4 text-gold-400" />
              <textarea required rows={5} className="input !pl-12 resize-none" placeholder="Tell us about your project, requirements, goals, and expected timeline… *" value={f.details} onChange={set('details')} />
            </div>
            <button type="submit" className="btn-gold mt-5 w-full !py-4 text-base"><Send size={18} /> Send Message</button>
            <AnimatePresence>
              {sent && <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-center justify-center gap-2 text-sm text-emerald-400"><CheckCircle2 size={18} /> Thanks! Opening your mail app — we’ll reply within 24 hours.</motion.p>}
            </AnimatePresence>
          </form>
        </Reveal>
      </section>

      <Reveal className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-2xl border border-gold-500/30 bg-white/[0.02] p-5 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(({ icon: I, t, d }, i) => (
            <div key={t} className={`flex items-center gap-3 ${i ? 'lg:border-l lg:border-gold-500/20 lg:pl-5' : ''}`}>
              <I className="h-9 w-9 shrink-0 text-gold-400" strokeWidth={1.4} /><div className="leading-tight"><div className="font-semibold">{t}</div><div className="mt-0.5 text-xs text-white/70">{d}</div></div>
            </div>
          ))}
        </div>
      </Reveal>

      <CTA title="Let’s Build Something" gold="Great Together" text="From idea to execution, we help you build scalable and successful digital products." button="Start Your Project" />
    </>
  )
}