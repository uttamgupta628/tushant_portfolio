import { motion } from 'framer-motion'

const FEATHER = 'radial-gradient(ellipse 70% 72% at 50% 50%, #000 62%, transparent 100%)'

/** Hero artwork (laptop + phone) — uses the original design image. */
export default function Devices({ className = '', src = '/images/hero-devices.jpg', alt = 'Binary Bossess Software Solutions' }) {
  return (
    <div className={`relative mx-auto w-full max-w-[600px] ${className}`}>
      <motion.div className="absolute inset-[8%] rounded-full bg-gold-500/20 blur-3xl" animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.img
        src={src}
        alt={alt}
        className="relative w-full select-none"
        style={{ WebkitMaskImage: FEATHER, maskImage: FEATHER }}
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        draggable={false}
      />
    </div>
  )
}
