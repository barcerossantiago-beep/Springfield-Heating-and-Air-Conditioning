import { motion } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'

const reviews = [
  {
    name: 'Joseph Espinosa',
    rating: 5,
    quote:
      'Technicians Stan and Trent did a great job installing my wall-mounted boiler combi. Sales rep Luis was thorough and engaged from start to complete. Strongly recommend this team for boiler work.',
    job: 'Combi boiler install',
  },
  {
    name: 'Don Deloach',
    rating: 5,
    quote:
      'Thomas Lopez did my annual A/C and furnace tuneup yesterday. Found a leaking part and scheduled the warranty repair for today. Very professional and friendly — took the time to fully explore repair options and explained in easily understandable terms. Jordan installed the replacement part. Great job. Quick and efficient.',
    job: 'Tune-up + warranty repair',
  },
  {
    name: 'JM Scott',
    rating: 5,
    quote:
      'I cannot say enough good things about my experience. They were able to work me in for same-day service on a Saturday, even though I was not a customer of their company. Jordan Hamlin, the tech that came out, was polite, knowledgeable and did an awesome job getting my A/C back up and running.',
    job: 'Same-day A/C rescue',
  },
]

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < n ? '#ffb45c' : 'rgba(255,255,255,0.15)'}>
          <path d="M12 2l2.9 7.2 7.7.6-5.9 5 1.8 7.5L12 18.4 5.5 22.3l1.8-7.5-5.9-5 7.7-.6z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-32 px-6 lg:px-10 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full bg-heat-2/10 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-6 text-xs uppercase tracking-[0.28em] text-frost-2/55">
                <span className="h-px w-10 bg-frost-2/40" />
                What customers say
              </div>
            </Reveal>
            <RevealText
              as="h2"
              text="Reviews that name names."
              className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,6vw,96px)]"
            />
          </div>
          <Reveal delay={0.2}>
            <div className="flex items-center gap-4 glass rounded-2xl px-5 py-4">
              <div className="font-display text-5xl">4.3</div>
              <div>
                <Stars n={4} />
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-frost-2/55">
                  122 Google reviews
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-line bg-ink-2 p-8 flex flex-col"
            >
              <span className="absolute top-6 right-6 font-display text-6xl leading-none text-frost-2/10">"</span>
              <Stars n={r.rating} />
              <blockquote className="mt-5 text-frost-2/85 leading-relaxed text-[15px] flex-1">
                {r.quote}
              </blockquote>
              <figcaption className="mt-7 pt-6 border-t border-line flex items-center justify-between">
                <div>
                  <div className="font-display text-lg">{r.name}</div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-frost-2/55 mt-1">{r.job}</div>
                </div>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-cool to-heat-2 grid place-items-center font-display text-sm text-ink">
                  {r.name.split(' ').map((p) => p[0]).join('')}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
