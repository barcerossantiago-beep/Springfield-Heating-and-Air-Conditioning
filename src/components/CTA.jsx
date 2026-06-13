import { motion } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'
import MagneticButton from './MagneticButton'
import { BUSINESS, callHref, smsHref } from '../lib/constants'

export default function CTA() {
  return (
    <section className="relative px-6 lg:px-10 py-24">
      <div className="mx-auto max-w-[1280px] relative rounded-[36px] overflow-hidden border border-line bg-ink-2">
        {/* gradient backdrop */}
        <div className="absolute inset-0">
          <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-cool/30 blur-[140px] float-slow" />
          <div className="absolute -right-32 -bottom-32 h-[560px] w-[560px] rounded-full bg-heat-2/35 blur-[150px] float-slower" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              maskImage:
                'radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 90%)',
            }}
          />
        </div>

        <div className="relative px-6 sm:px-10 lg:px-20 py-20 lg:py-28 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-frost-2/65 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inset-0 rounded-full bg-heat-2" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-heat-2" />
              </span>
              Dispatcher on duty
            </div>
          </Reveal>

          <RevealText
            as="h2"
            text="No heat? No A/C? We're already on the way."
            className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,7vw,112px)] max-w-5xl mx-auto"
          />

          <Reveal delay={0.2}>
            <p className="mt-8 text-frost-2/70 text-lg max-w-2xl mx-auto leading-relaxed">
              Same-day service across Springfield and central Ohio. Call the number
              below — a real person picks up, books your slot, and texts you the
              tech's ETA before they roll.
            </p>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 flex flex-wrap justify-center gap-3"
          >
            <MagneticButton href={callHref} variant="heat">
              Call {BUSINESS.phoneDisplay}
            </MagneticButton>
            <MagneticButton href={smsHref} variant="light">
              Text us instead
            </MagneticButton>
          </motion.div>

          <Reveal delay={0.5}>
            <div className="mt-12 inline-flex items-center divide-x divide-line glass rounded-full px-2 py-2">
              <div className="px-4 text-[11px] uppercase tracking-[0.25em] text-frost-2/60">
                4.3 ★ · 122 reviews
              </div>
              <div className="px-4 text-[11px] uppercase tracking-[0.25em] text-frost-2/60">
                24/7 emergency
              </div>
              <div className="px-4 text-[11px] uppercase tracking-[0.25em] text-frost-2/60 hidden sm:block">
                Workmanship warranty
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
