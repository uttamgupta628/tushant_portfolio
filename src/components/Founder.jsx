import { useState } from 'react'
import { LogoMark } from './Logo'

/** Drop the founder photo at /public/images/founder.jpg — a styled placeholder shows until then. */
export default function Founder({ className = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden rounded-3xl border-2 border-gold-400/70 shadow-glow ${className}`}>
      {!failed ? (
        <img src="/images/founder.jpeg" alt="Trushant Raut, CEO & Founder" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" onError={() => setFailed(true)} />
      ) : (
        <div className="relative flex h-full min-h-[220px] w-full items-center justify-center bg-gradient-to-br from-[#241805] via-[#0c0a07] to-[#241805]">
          <div className="absolute h-56 w-56 rounded-full bg-gold-500/25 blur-3xl animate-pulseGlow" />
          <div className="relative flex flex-col items-center gap-3">
            <LogoMark className="h-20 w-20" />
            <span className="text-4xl font-extrabold gold-text">TR</span>
          </div>
        </div>
      )}
    </div>
  )
}
