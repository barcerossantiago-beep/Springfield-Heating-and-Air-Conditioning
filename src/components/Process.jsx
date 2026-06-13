import { motion } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'

const steps = [
  { n: '01', t: 'Call us', d: 'A live dispatcher picks up — usually first ring — books your slot, and texts the tech\'s name and ETA.' },
  { n: '02', t: 'Diagnose & explain', d: 'We pull the panel, show you the issue, and walk through the options. Repair, replace, or "this can wait until spring." Honest.' },
  { n: '03', t: 'Fix it right', d: 'Most repairs same-day. Bigger jobs scheduled fast — installs typically within 48 hours of approval.' },
  { n: '04', t: 'Stand behind it', d: 'Workmanship warranty on every job. If something acts up, we come back. No "well, you signed off" runaround.' },
]

export default function Process() {
  return (
    <section className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-6 text-xs uppercase tracking-[0.28em] text-frost-2/55">
                <span className="h-px w-10 bg-frost-2/40" />
                How it works
              </div>
            </Reveal>
            <RevealText
              as="h2"
              text="Four steps. No surprises."
              className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,6vw,96px)]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-12 left-12 right-12 h-px bg-gradient-to-r from-cool via-frost-2/30 to-heat-2" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative glass rounded-3xl p-7"
            >
              <div className="relative h-12 w-12 rounded-full bg-ink border border-line grid place-items-center">
                <span className="font-display text-base">{s.n}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm text-frost-2/65 leading-relaxed">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
