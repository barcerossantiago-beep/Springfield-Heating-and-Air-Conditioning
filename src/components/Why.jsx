import { motion } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'

const reasons = [
  {
    n: '01',
    title: 'Technicians who explain it',
    body: 'Our crew shows you the leaking part, walks you through the repair options, and prices it in plain English. No tech-speak as a sales tactic.',
  },
  {
    n: '02',
    title: 'Same-day, including Saturdays',
    body: 'When you call, we don\'t schedule you out three weeks. Most service calls go out same-day — even on weekends — because no heat at 2 AM isn\'t a weekday problem.',
  },
  {
    n: '03',
    title: 'We honor the warranty',
    body: 'When a part is under warranty, we don\'t pretend it isn\'t to upsell you. We schedule the warranty repair and get it done — usually the next morning.',
  },
  {
    n: '04',
    title: 'Real people, every call',
    body: 'A live person answers, books you in, and follows up after the job is done. Not a phone tree, not a chatbot, not a callback in three business days.',
  },
]

export default function Why() {
  return (
    <section id="why" className="relative py-32 px-6 lg:px-10 overflow-hidden">
      {/* Background drama */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-32 top-32 h-[480px] w-[480px] rounded-full bg-cool-2/15 blur-[120px] float-slow" />
        <div className="absolute -right-32 bottom-10 h-[520px] w-[520px] rounded-full bg-heat-2/15 blur-[140px] float-slower" />
      </div>

      <div className="mx-auto max-w-[1280px] grid lg:grid-cols-[1fr_1.3fr] gap-16 lg:gap-24 items-start">
        {/* Sticky left */}
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <div className="flex items-center gap-3 mb-6 text-xs uppercase tracking-[0.28em] text-frost-2/55">
              <span className="h-px w-10 bg-frost-2/40" />
              Why us
            </div>
          </Reveal>
          <RevealText
            as="h2"
            text="The HVAC company your neighbor actually recommends."
            className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,5.5vw,82px)]"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 text-frost-2/65 text-base lg:text-lg max-w-md leading-relaxed">
              We're the crew Springfield calls when their first HVAC company drops
              the ball. A 4.3-star average across 122 Google reviews — and most of
              those reviews call out a technician by name.
            </p>
          </Reveal>
        </div>

        {/* Right list */}
        <ul className="space-y-2">
          {reasons.map((r, i) => (
            <motion.li
              key={r.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative grid grid-cols-[auto_1fr] gap-6 lg:gap-10 py-8 border-t border-line"
            >
              <div className="font-display text-5xl lg:text-7xl text-frost-2/25 group-hover:text-heat-2 transition-colors duration-500 leading-none">
                {r.n}
              </div>
              <div>
                <h3 className="font-display text-2xl lg:text-3xl tracking-tight">{r.title}</h3>
                <p className="mt-3 text-frost-2/65 leading-relaxed text-base lg:text-lg max-w-xl">
                  {r.body}
                </p>
              </div>
              <div className="pointer-events-none absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-heat-2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
