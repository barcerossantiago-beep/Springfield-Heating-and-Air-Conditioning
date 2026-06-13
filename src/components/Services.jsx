import { motion } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'

const services = [
  {
    tag: '01',
    title: 'Furnace Repair & Install',
    desc: 'Gas, electric, high-efficiency — diagnosed honestly, repaired same-day when parts allow, replaced only when it actually makes sense.',
    tone: 'heat',
    bullets: ['Same-day diagnostics', 'Carrier · Trane · Lennox', 'Up to 98% AFUE installs'],
  },
  {
    tag: '02',
    title: 'A/C Service & Replacement',
    desc: 'From a frozen evaporator coil in July to a full system swap — we keep central Ohio cool when the heat index spikes.',
    tone: 'cool',
    bullets: ['Tune-ups & deep cleans', 'SEER2 high-efficiency upgrades', 'Refrigerant leak repair'],
  },
  {
    tag: '03',
    title: 'Boiler & Hydronic',
    desc: 'Combi boilers, wall-mount installs, baseboard and radiant heat. The work our customers consistently call out by name.',
    tone: 'heat',
    bullets: ['Wall-mount combi installs', 'Baseboard & radiant', 'Annual safety inspections'],
  },
  {
    tag: '04',
    title: 'Heat Pumps & Mini-Splits',
    desc: 'Single-zone, multi-zone, and cold-climate heat pumps for additions, garages, and whole-home electrification.',
    tone: 'cool',
    bullets: ['Ductless mini-splits', 'Cold-climate heat pumps', 'Zoned comfort design'],
  },
  {
    tag: '05',
    title: 'Indoor Air Quality',
    desc: 'Whole-home humidifiers, media filtration, UV, and ventilation. Stop reacting to dry skin and dust — fix it at the system.',
    tone: 'heat',
    bullets: ['Media & HEPA filtration', 'UV air purification', 'Whole-home humidifiers'],
  },
  {
    tag: '06',
    title: 'Maintenance Plans',
    desc: 'Tune-ups twice a year, priority scheduling, discounted repairs. The cheapest insurance against a no-heat night in February.',
    tone: 'cool',
    bullets: ['Spring + fall tune-ups', 'Priority emergency slots', '15% repair discount'],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="flex items-center gap-3 mb-6 text-xs uppercase tracking-[0.28em] text-frost-2/55">
            <span className="h-px w-10 bg-frost-2/40" />
            What we do
          </div>
        </Reveal>

        <RevealText
          as="h2"
          text="Six services. One number to call."
          className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,6vw,96px)] max-w-5xl"
        />

        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-frost-2/65 text-base lg:text-lg">
            Every job — from a 2 AM no-heat call to a full system replacement — runs
            through the same crew, the same standards, and the same honest pricing.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.article
              key={s.tag}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-3xl border border-line bg-ink-2 p-7 overflow-hidden"
            >
              {/* hover glow */}
              <div
                className={`pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  s.tone === 'heat'
                    ? 'bg-[radial-gradient(circle_at_30%_0%,rgba(255,122,42,0.18),transparent_60%)]'
                    : 'bg-[radial-gradient(circle_at_30%_0%,rgba(42,139,255,0.18),transparent_60%)]'
                }`}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.28em] text-frost-2/45">{s.tag}</span>
                  <span className={`h-2.5 w-2.5 rounded-full ${s.tone === 'heat' ? 'bg-heat-2' : 'bg-cool'}`} />
                </div>
                <h3 className="mt-6 font-display text-2xl lg:text-3xl leading-tight">{s.title}</h3>
                <p className="mt-4 text-sm text-frost-2/65 leading-relaxed">{s.desc}</p>

                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-sm text-frost-2/75">
                      <span className={`h-1 w-1 rounded-full ${s.tone === 'heat' ? 'bg-heat-2' : 'bg-cool'}`} />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center gap-2 text-sm text-frost-2/55 group-hover:text-frost transition-colors">
                  Learn more
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
