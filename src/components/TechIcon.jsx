import { SiReact, SiNextdotjs, SiLaravel, SiNodedotjs, SiFlutter, SiFirebase, SiSupabase, SiPostgresql, SiMongodb,
  SiHtml5, SiTailwindcss, SiPhp, SiExpress, SiExpo, SiAndroid, SiApple, SiVercel, SiDocker, SiHostinger,
  SiStripe, SiMapbox, SiGoogle, SiZoho, SiClaude } from 'react-icons/si'
import { FaAws, FaCss3Alt } from 'react-icons/fa'

const MAP = {
  'React': [SiReact, '#61DAFB'],
  'React Native': [SiReact, '#61DAFB'],
  'Next.js': [SiNextdotjs, '#ffffff'],
  'Laravel': [SiLaravel, '#FF2D20'],
  'Node.js': [SiNodedotjs, '#6CC24A'],
  'Flutter': [SiFlutter, '#54C5F8'],
  'Firebase': [SiFirebase, '#FFCA28'],
  'Supabase': [SiSupabase, '#3ECF8E'],
  'PostgreSQL': [SiPostgresql, '#5B8FD6'],
  'MongoDB': [SiMongodb, '#47A248'],
  'HTML': [SiHtml5, '#E34F26'],
  'CSS': [FaCss3Alt, '#2D8CF0'],
  'Tailwind': [SiTailwindcss, '#38BDF8'],
  'PHP': [SiPhp, '#8993BE'],
  'Express': [SiExpress, '#ffffff'],
  'Expo': [SiExpo, '#ffffff'],
  'Android': [SiAndroid, '#3DDC84'],
  'iOS': [SiApple, '#ffffff'],
  'Vercel': [SiVercel, '#ffffff'],
  'AWS': [FaAws, '#FF9900'],
  'Docker': [SiDocker, '#2496ED'],
  'Hostinger': [SiHostinger, '#8C6BFF'],
  'Stripe': [SiStripe, '#635BFF'],
  'Mapbox': [SiMapbox, '#4264FB'],
  'Google APIs': [SiGoogle, '#ffffff'],
  'Zoho': [SiZoho, '#E42527'],
  'Claude': [SiClaude, '#D97757'],
}

export function Icon({ name, className = 'h-6 w-6' }) {
  const hit = MAP[name]
  if (!hit) return <span className="text-lg font-bold text-gold-300">AI</span>
  const [I, color] = hit
  return <I className={className} style={{ color }} />
}

export default function TechIcon({ name, size = 'md' }) {
  const sm = size === 'sm'
  return (
    <div
      className={`group flex flex-col items-center justify-center rounded-xl border border-gold-500/30 bg-white/[0.03] text-center text-white/90
      transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:bg-gold-400/10 hover:shadow-glow-sm
      ${sm ? 'min-h-[64px] w-full gap-1 px-1 py-2 text-[11px]' : 'min-h-[76px] w-full gap-1.5 px-2 py-3 text-xs'}`}
    >
      <span className="transition-transform duration-300 group-hover:scale-110"><Icon name={name} className={sm ? 'h-5 w-5' : 'h-7 w-7'} /></span>
      <span className="leading-tight">{name}</span>
    </div>
  )
}
