import { motion } from 'framer-motion'

const PROJECT_IMG = {
  lens: '/images/project-lens.jpg',
  winntus: '/images/project-winntus.jpg',
  property: '/images/project-property.jpg',
  thump: '/images/project-thump.jpg',
  cosmic: '/images/project-cosmic.jpg',
  doctor: '/images/project-doctor.jpg',
}

const SERVICE_IMG = {
  mobile: '/images/service-mobile.jpg',
  web: '/images/service-web.jpg',
  custom: '/images/service-custom.jpg',
  ai: '/images/service-ai.jpg',
}

/** Project screenshot (original design image). */
export default function ProjectArt({ theme, compact = false }) {
  return (
    <div className={`relative w-full overflow-hidden bg-black ${compact ? 'h-full' : 'aspect-[1.9/1]'}`}>
      <motion.img
        src={PROJECT_IMG[theme]}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        draggable={false}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
  )
}

const FADE = 'linear-gradient(90deg, transparent 0, #000 30%), linear-gradient(180deg, #000 72%, transparent 100%)'

/** Service artwork (original design image), feathered into the card. */
export function ServiceArt({ theme }) {
  return (
    <img
      src={SERVICE_IMG[theme]}
      alt=""
      loading="lazy"
      className="h-full w-full object-cover"
      style={{ WebkitMaskImage: FADE, maskImage: FADE, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' }}
      draggable={false}
    />
  )
}
