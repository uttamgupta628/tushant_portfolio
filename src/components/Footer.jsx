import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold-500/20 bg-black/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Link to="/"><Logo /></Link>
        <div className="flex items-center gap-3">
          {[
            [FaLinkedinIn, 'LinkedIn', 'https://linkedin.com'],
            [() => <span className="text-lg font-extrabold leading-none">up</span>, 'Upwork', 'https://upwork.com'],
            [FaGithub, 'GitHub', 'https://github.com'],
            [FaWhatsapp, 'WhatsApp', 'https://wa.me/917875473210'],
          ].map(([I, label, href]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/30 text-white transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:text-gold-300 hover:shadow-glow-sm">
              <I size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-white/40">© {new Date().getFullYear()} Binary Bossess Software Solutions. All rights reserved.</div>
    </footer>
  )
}
