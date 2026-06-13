import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'

const faqs = [
  {
    q: 'Do you offer same-day service?',
    a: 'Yes — most service calls go out same-day, including weekends. When you call, our dispatcher gives you a real window and texts the tech\'s name and ETA before they arrive.',
  },
  {
    q: 'What does a service call cost?',
    a: 'Diagnostic visits are a flat, transparent rate quoted on the phone — no "we\'ll see when we get there." If you approve the repair, the diagnostic is rolled into the job. Estimates for new equipment are always free.',
  },
  {
    q: 'Do you service boilers, not just forced-air?',
    a: 'Yes. Wall-mount combi installs, baseboard and radiant systems, and annual safety inspections are a core part of what we do — and a lot of what our reviews call out by name.',
  },
  {
    q: 'What brands do you install?',
    a: 'Carrier, Trane, Lennox, Rheem, Goodman, and Bosch heat pumps, plus the major boiler manufacturers. We size the system to the home, not to whatever\'s on the truck.',
  },
  {
    q: 'Do you do warranty repairs from other companies?',
    a: 'Yes — if your equipment is under manufacturer warranty, we can usually file the claim and complete the repair. Bring your install paperwork if you have it.',
  },
  {
    q: 'What areas do you cover?',
    a: 'Springfield, Columbus, and the surrounding central Ohio communities — Clark, Madison, Champaign, Franklin, and Greene counties. Call to confirm your zip.',
  },
]

function Item({ q, a, open, onClick, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-line"
    >
      <button
        type="button"
        onClick={onClick}
        className="w-full py-7 flex items-center justify-between gap-6 text-left group"
      >
        <span className="font-display text-xl lg:text-2xl tracking-tight pr-4">{q}</span>
        <span className={`relative h-9 w-9 rounded-full border border-line grid place-items-center shrink-0 transition-all ${open ? 'bg-heat-2 border-heat-2' : 'group-hover:border-frost-2/40'}`}>
          <span className={`absolute h-px w-3.5 transition-colors ${open ? 'bg-ink' : 'bg-frost'}`} />
          <span className={`absolute h-px w-3.5 rotate-90 transition-all ${open ? 'bg-ink scale-0' : 'bg-frost scale-100'}`} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-7 pr-12 text-frost-2/70 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-[1080px]">
        <div className="text-center mb-16">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-6 text-xs uppercase tracking-[0.28em] text-frost-2/55">
              <span className="h-px w-10 bg-frost-2/40" />
              FAQ
              <span className="h-px w-10 bg-frost-2/40" />
            </div>
          </Reveal>
          <RevealText
            as="h2"
            text="Answers, before you call."
            className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,6vw,84px)]"
          />
        </div>

        <div className="border-t border-line">
          {faqs.map((f, i) => (
            <Item
              key={f.q}
              i={i}
              q={f.q}
              a={f.a}
              open={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
