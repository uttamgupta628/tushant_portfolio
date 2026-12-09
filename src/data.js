import {
  Code2, Layers, Users, Globe, Smartphone, Monitor, Cpu, ShoppingCart, Building2, HeartPulse,
  Truck, Dumbbell, CalendarCheck, Users2, Cloud, ShieldCheck, Rocket, PenTool, Settings2,
  Gem, Handshake, Headphones, Target, TrendingUp, Lightbulb, ClipboardCheck, Server, Database, PlugZap,
} from 'lucide-react'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/tech-stack', label: 'Tech Stack' },
  { to: '/contact', label: 'Contact' },
]

export const STATS = [
  { icon: Code2, value: 13, suffix: '+', label: 'Years Experience' },
  { icon: Layers, value: 174, suffix: '+', label: 'Projects Delivered' },
  { icon: Users, value: 50, suffix: '+', label: 'Global Clients' },
  { icon: Globe, value: 10, suffix: '+', label: 'Countries Served' },
]

export const MAIN_SERVICES = [
  { icon: Smartphone, title: 'Mobile App Development', short: 'iOS, Android, Flutter, React Native, Expo', desc: 'Build feature-rich, high-performance mobile applications for iOS and Android with a great user experience.', theme: 'mobile', tags: ['iOS', 'Android', 'Flutter', 'React Native'] },
  { icon: Monitor, title: 'Web Development', short: 'React, Next.js, Laravel, Node.js, PHP, WordPress', desc: 'Modern, responsive and scalable web applications that deliver real business value.', theme: 'web', tags: ['React', 'Next.js', 'Laravel', 'Node.js'] },
  { icon: Layers, title: 'Custom Software Development', short: 'ERP, CRM, Automation, Business Solutions', desc: 'Tailor-made software solutions to automate operations, manage workflows and grow your business.', theme: 'custom', tags: ['ERP', 'CRM', 'Inventory', 'Workflow'] },
  { icon: Cpu, title: 'AI & Integration', short: 'AI Integrations, APIs, Third-party Services, Automation', desc: 'Integrate AI, third-party services and advanced technologies to increase efficiency and innovation.', theme: 'ai', tags: ['OpenAI', 'Claude', 'APIs', 'Automation'] },
]

export const ADDITIONAL_SERVICES = [
  { icon: ShoppingCart, label: 'E-Commerce Solutions' },
  { icon: Building2, label: 'Real Estate Solutions' },
  { icon: HeartPulse, label: 'Healthcare Solutions' },
  { icon: Truck, label: 'Delivery & Tracking Systems' },
  { icon: Dumbbell, label: 'Fitness & Wellness Apps' },
  { icon: CalendarCheck, label: 'Booking & Appointment Apps' },
  { icon: Users2, label: 'B2B / B2C Platforms' },
  { icon: Cloud, label: 'Cloud & Server Setup' },
  { icon: ShieldCheck, label: 'Maintenance & Support' },
  { icon: Rocket, label: 'MVP & Product Launch' },
  { icon: PenTool, label: 'UI / UX Design' },
  { icon: Settings2, label: 'Third-Party Integrations' },
]

export const PROJECTS = [
  { id: 'lens', title: 'Lens Tracker', cat: 'Mobile Apps', badge: 'Mobile App', short: 'Camera Utility App', desc: 'A smart camera utility app with advanced tracking and photo management features.', platforms: ['Android', 'iOS'], theme: 'lens' },
  { id: 'winntus', title: 'Winntus', cat: 'Mobile Apps', badge: 'Mobile App', short: 'Business & Networking App', desc: 'A business and networking app to connect professionals, build opportunities and grow businesses.', platforms: ['iOS', 'Android'], theme: 'winntus' },
  { id: 'intl', title: 'International Property', cat: 'Real Estate', badge: 'Real Estate App', short: 'Real Estate Platform', desc: 'A real estate platform for property discovery, listing, and inquiry management with a smooth user experience.', platforms: ['iOS', 'Android'], theme: 'property' },
  { id: 'thump', title: 'Thump Infinity', cat: 'E-Commerce', badge: 'E-Commerce App', short: 'Electronic Item Ordering System', desc: 'An electronic item ordering system for browsing, buying and managing electronic products with real-time order tracking.', platforms: ['Android', 'iOS'], theme: 'thump' },
  { id: 'cosmic', title: 'Cosmic Infra', cat: 'Web Apps / Websites', badge: 'Website', short: 'Real Estate Website', desc: 'A modern real estate website for showcasing projects, properties and company information to drive business inquiries.', platforms: ['Website'], theme: 'cosmic' },
  { id: 'doctor', title: 'Doctor-Patient Booking System', cat: 'Healthcare', badge: 'Mobile App', short: 'Online Doctor Appointment App', desc: 'An online doctor appointment app that connects patients with doctors, enabling easy booking, schedule management and notifications.', platforms: ['Android', 'iOS'], theme: 'doctor' },
]

export const FILTERS = ['All Projects', 'Mobile Apps', 'Web Apps / Websites', 'E-Commerce', 'Real Estate', 'Healthcare']

export const FOUNDER_SKILLS = [
  { icon: Code2, label: 'Full-Stack Developer' },
  { icon: Target, label: 'Product Strategy' },
  { icon: Users, label: 'Client Consultation' },
  { icon: TrendingUp, label: 'Business Growth' },
]

export const PROCESS = [
  { icon: Lightbulb, title: 'Discover', desc: 'Understand your idea and goals' },
  { icon: PenTool, title: 'Design', desc: 'Create intuitive and modern UI/UX' },
  { icon: Code2, title: 'Develop', desc: 'Build a scalable and reliable solution' },
  { icon: ClipboardCheck, title: 'Test', desc: 'Ensure quality and performance' },
  { icon: Rocket, title: 'Launch', desc: 'Go live and provide ongoing support' },
]

export const HIGHLIGHTS = [
  { icon: Gem, label: '13+ Years Industry Experience' },
  { icon: Layers, label: 'End-to-End Development' },
  { icon: Handshake, label: 'Client-Centric Approach' },
  { icon: Rocket, label: 'Scalable & Future-Ready Solutions' },
  { icon: ShieldCheck, label: 'Quality Assurance' },
  { icon: Headphones, label: 'Dedicated Technical Support' },
]

export const STACK_CATEGORIES = [
  { icon: Monitor, title: 'Front-end Development', desc: 'Modern, responsive and high-performance user interfaces.', items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind'] },
  { icon: Server, title: 'Back-end Development', desc: 'Robust, secure and scalable server-side solutions.', items: ['PHP', 'Laravel', 'Node.js', 'Express'] },
  { icon: Smartphone, title: 'Mobile App Development', desc: 'Cross-platform and native mobile applications for iOS and Android.', items: ['Flutter', 'React Native', 'Expo', 'Android', 'iOS'] },
  { icon: Database, title: 'Database & Data Management', desc: 'Reliable, high-performance and scalable database solutions.', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase'] },
  { icon: Cloud, title: 'Cloud, Hosting & DevOps', desc: 'Deploy, scale and manage applications with modern cloud infrastructure.', items: ['Vercel', 'AWS', 'Docker', 'Hostinger'] },
  { icon: PlugZap, title: 'Integrations & APIs', desc: 'Seamless integration with third-party services and business tools.', items: ['Stripe', 'Mapbox', 'Google APIs', 'Zoho', 'AI APIs'] },
]

export const COMBOS = [
  { icon: Smartphone, title: 'Mobile App (iOS & Android)', desc: 'For high-performance mobile applications with a great user experience.', items: ['Flutter', 'React Native', 'Expo'] },
  { icon: Layers, title: 'Web App / PWA', desc: 'For fast, scalable and SEO-friendly web applications.', items: ['Next.js', 'React', 'Supabase', 'Vercel'] },
  { icon: Rocket, title: 'MVP / Rapid Prototype', desc: 'For quick product validation and faster time-to-market.', items: ['Next.js', 'Supabase', 'Mapbox', 'Claude'] },
]

export const HOME_TECH = ['React', 'Next.js', 'Laravel', 'Node.js', 'Flutter', 'React Native', 'Firebase', 'Supabase', 'PostgreSQL']
export const ABOUT_TECH = ['React', 'Next.js', 'Laravel', 'Node.js', 'Flutter', 'React Native', 'Firebase', 'Supabase', 'PostgreSQL', 'MongoDB', 'AI APIs']

export const PROJECT_TYPES = ['Mobile App', 'Web App / Website', 'E-Commerce', 'Real Estate', 'Healthcare', 'Custom Software', 'AI & Integration', 'Other']
