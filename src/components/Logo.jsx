export function LogoMark({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE29A" />
          <stop offset="1" stopColor="#E8A21A" />
        </linearGradient>
      </defs>
      <g stroke="url(#lg)" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 4 54 17v18" />
        <path d="M10 29V17L32 4" />
        <path d="M32 60 10 47V35" />
        <path d="M54 43v4L32 60" />
        <path d="M32 16 44 23v7L32 37 20 30v-7z" />
        <path d="M32 27 44 34v7L32 48 20 41" />
      </g>
    </svg>
  )
}

/** Original logo image. */
export default function Logo({ size = 'md' }) {
  return (
    <img
      src="/images/logo.png"
      alt="Binary Bossess Software Solutions"
      className={`select-none object-contain mix-blend-lighten ${size === 'lg' ? 'h-32' : 'h-[72px] sm:h-24'} w-auto`}
      draggable={false}
    />
  )
}