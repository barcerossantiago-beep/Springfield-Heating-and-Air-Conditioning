import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import MagneticButton from './MagneticButton'
import { BUSINESS, callHref, smsHref } from '../lib/constants'

const headline1 = 'Cold winters.'
const headline2 = 'Brutal summers.'
const headline3 = 'We handle both.'

function AnimatedLine({ text, delay = 0, gradient = false, stroke = false }) {
  const words = text.split(' ')
  return (
    <span className="block overflow-hidden">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
          <motion.span
            className={`inline-block ${gradient ? 'hot-cold-gradient' : ''} ${stroke ? 'text-stroke' : ''}`}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const wrap = useRef(null)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={wrap} className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-28 pb-20">
      {/* Atmospheric background */}
      <div className="absolute inset-0 -z-10">
        {/* Cool side */}
        <div className="absolute -left-40 top-10 w-[680px] h-[680px] rounded-full bg-cool/25 blur-[140px] float-slow" />
        {/* Hot side */}
        <div className="absolute -right-40 bottom-0 w-[720px] h-[720px] rounded-full bg-heat-2/25 blur-[150px] float-slower" />
        {/* Middle accent */}
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-cool-2/15 blur-[120px] drift" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 80% 60% at 50% 50%, #000 40%, transparent 90%)',
          }}
        />

        {/* Subtle radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#07090f_85%)]" />
      </div>

      <motion.div style={{ y, opacity }} className="relative mx-auto max-w-[1280px] w-full px-6 lg:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="pulse-ring absolute inset-0 rounded-full bg-heat-2" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-heat-2" />
          </span>
          <span className="text-xs uppercase tracking-[0.28em] text-frost-2/70">
            On call · {BUSINESS.city.split(',')[0]} & central Ohio
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display font-light leading-[0.92] tracking-tight text-[clamp(48px,9.5vw,180px)]">
          <AnimatedLine text={headline1} delay={0.1} stroke />
          <AnimatedLine text={headline2} delay={0.3} stroke />
          <AnimatedLine text={headline3} delay={0.55} gradient />
        </h1>

        {/* Subline + CTAs */}
        <div className="mt-12 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-end">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg lg:text-xl text-frost-2/75 max-w-xl leading-relaxed"
          >
            Same-day furnace, boiler, and A/C service across Springfield and central
            Ohio. Honest pricing, technicians who explain what they're doing, and a
            crew that shows up — even on a Saturday.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 lg:justify-end"
          >
            <MagneticButton href={callHref} variant="heat" ariaLabel="Call Springfield Heating and Air">
              <PhoneIcon />
              Call {BUSINESS.phoneDisplay}
            </MagneticButton>
            <MagneticButton href={smsHref} variant="ghost" ariaLabel="Text us">
              <ChatIcon />
              Text us
            </MagneticButton>
          </motion.div>
        </div>

        {/* Floating temp gauges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl"
        >
          {[
            { k: '24/7', l: 'Emergency on-call' },
            { k: 'Same-day', l: 'Service windows' },
            { k: '4.3 ★', l: '122 Google reviews' },
            { k: 'Free', l: 'Repair estimates' },
          ].map((b, i) => (
            <motion.div
              key={b.k}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.5 + i * 0.08 }}
              className="glass rounded-2xl px-4 py-3"
            >
              <div className="font-display text-2xl">{b.k}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-frost-2/55 mt-1">{b.l}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-frost-2/40"
      >
        <span>Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-frost-2/40 to-transparent" />
      </motion.div>
    </section>
  )
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>
    </svg>
  )
}
function ChatIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
    </svg>
  )
}
