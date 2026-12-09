import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import Devices from './Devices'
import { stagger, item } from './Reveal'

export default function PageHero({ crumb, eyebrow, title, gold, text, chips = [], right, children }) {
  return (
    <section className="relative overflow-hidden pt-[76px]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-16 lg:pt-12">
        <motion.div variants={stagger} initial="hidden" animate="show" className="relative z-10">
          {crumb && (
            <motion.div variants={item} className="mb-6 flex items-center gap-2 text-sm text-white/70">
              <Link to="/" className="hover:text-gold-300">Home</Link><ChevronRight size={14} /><span>{crumb}</span>
            </motion.div>
          )}
          {eyebrow && <motion.div variants={item} className="eyebrow mb-4">{eyebrow}</motion.div>}
          <motion.h1 variants={item} className="text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            {title}{gold && <><br /><span className="gold-text">{gold}</span></>}
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-xl text-base text-white/80 sm:text-lg">{text}</motion.p>
          {chips.length > 0 && (
            <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              {chips.map(({ icon: I, label, check }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/85">
                  <I className={check ? 'h-5 w-5 fill-gold-400 text-black' : 'h-6 w-6 text-gold-400'} strokeWidth={check ? 2.5 : 1.6} />{label}
                </div>
              ))}
            </motion.div>
          )}
          {children && <motion.div variants={item}>{children}</motion.div>}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 60, scale: 0.94 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="relative z-0">
          {right ?? <Devices />}
        </motion.div>
      </div>
    </section>
  )
}
