import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, right, noLine }) {
  return (
    <Reveal className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
      <div>
        <div className={noLine ? 'text-xs font-semibold uppercase tracking-[0.2em] text-gold-400' : 'eyebrow'}>{eyebrow}</div>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">{title}</h2>
      </div>
      {right}
    </Reveal>
  )
}
