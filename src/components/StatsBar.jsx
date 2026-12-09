import Reveal from './Reveal'
import Counter from './Counter'
import { STATS } from '../data'

export default function StatsBar({ className = '' }) {
  return (
    <Reveal className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="grid grid-cols-2 gap-y-6 rounded-2xl border border-gold-500/35 bg-gradient-to-r from-[#1a1205]/80 via-black/60 to-[#1a1205]/80 px-4 py-6 shadow-glow-sm md:grid-cols-4 md:py-5">
        {STATS.map(({ icon: I, value, suffix, label }, i) => (
          <div key={label} className={`flex items-center justify-center gap-3 sm:gap-4 ${i > 0 ? 'md:border-l md:border-gold-500/25' : ''}`}>
            <I className="h-9 w-9 text-gold-400 sm:h-11 sm:w-11" strokeWidth={1.4} />
            <div className="leading-tight">
              <div className="text-2xl font-bold sm:text-3xl"><Counter value={value} suffix={suffix} /></div>
              <div className="text-xs text-white/80 sm:text-sm">{label}</div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
