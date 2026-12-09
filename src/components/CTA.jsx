import { Link } from 'react-router-dom'
import { Check, Send } from 'lucide-react'
import Reveal from './Reveal'

export function WaveLines({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 overflow-hidden ${className}`} aria-hidden>
      <div className="flex w-[200%] animate-wave">
        {[0, 1].map((k) => (
          <svg key={k} viewBox="0 0 800 100" preserveAspectRatio="none" className="h-24 w-1/2">
            <defs><linearGradient id={`cw${k}`} x1="0" x2="1"><stop offset="0" stopColor="#F5B83D" stopOpacity="0" /><stop offset=".5" stopColor="#FFD27A" /><stop offset="1" stopColor="#F5B83D" stopOpacity="0" /></linearGradient></defs>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M0 ${70 - i * 3} C 200 ${20 + i * 6}, 300 ${110 - i * 4}, 400 ${60 - i * 2} S 650 ${10 + i * 5}, 800 ${70 - i * 3}`} stroke={`url(#cw${k})`} strokeWidth="1.2" fill="none" opacity={0.9 - i * 0.18} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  )
}

export default function CTA({ title = 'Got a Project in Mind?', gold, text, bullets, button = 'Get a Free Consultation' }) {
  return (
    <Reveal className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="glow-band px-6 py-10 sm:px-12 sm:py-12">
        <div className="absolute -left-24 top-0 h-full w-72 bg-gold-500/20 blur-3xl animate-pulseGlow" />
        <WaveLines />
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}{gold && <><br /><span className="gold-text">{gold}</span></>}</h2>
            {text && <p className="mt-3 text-white/80">{text}</p>}
          </div>
          {bullets && (
            <ul className="space-y-2 border-gold-500/30 text-sm text-white/85 lg:border-l lg:pl-10">
              {bullets.map((b) => <li key={b} className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded-full border border-gold-400 text-gold-400"><Check size={12} /></span>{b}</li>)}
            </ul>
          )}
          <Link to="/contact" className="btn-gold !px-8 !py-4 text-base"><Send size={18} /> {button}</Link>
        </div>
      </div>
    </Reveal>
  )
}
