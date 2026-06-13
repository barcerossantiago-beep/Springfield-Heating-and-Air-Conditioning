import { Reveal } from './Reveal'
import Counter from './Counter'

const stats = [
  { v: 4.3, dec: 1, s: '★', label: 'Google rating' },
  { v: 122, label: 'Verified reviews' },
  { v: 24, s: '/7', label: 'Emergency dispatch' },
  { v: 100, s: '%', label: 'Workmanship warranty' },
]

export default function Stats() {
  return (
    <section className="relative py-28 px-6 lg:px-10 border-y border-line bg-ink-2/40">
      <div className="mx-auto max-w-[1280px] grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="flex flex-col">
              <div className="font-display text-[clamp(48px,7vw,108px)] leading-none tracking-tight">
                <Counter value={s.v} decimals={s.dec ?? 0} suffix={s.s ?? ''} duration={1600 + i * 150} />
              </div>
              <div className="mt-4 text-xs uppercase tracking-[0.28em] text-frost-2/55">
                {s.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
