import { motion } from 'framer-motion'
import { Reveal, RevealText } from './Reveal'

/* Mock "browser window" job cards — no placeholder images */
function WindowChrome({ url }) {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-ink-3/70">
      <span className="h-2.5 w-2.5 rounded-full bg-heat-2/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-frost-2/40" />
      <span className="h-2.5 w-2.5 rounded-full bg-cool/70" />
      <span className="ml-3 text-[11px] text-frost-2/45 truncate">{url}</span>
    </div>
  )
}

function BoilerSwapMock() {
  return (
    <div className="bg-gradient-to-br from-ink-2 to-ink-3 p-6 aspect-[4/3] relative overflow-hidden">
      {/* room outline */}
      <div className="absolute inset-6 border border-line rounded-md" />
      {/* boiler unit */}
      <motion.div
        initial={{ y: 8 }}
        animate={{ y: [-2, 4, -2] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-8 right-10 h-32 w-20 rounded-md bg-gradient-to-b from-frost-2/15 to-cool/20 border border-cool/30 cool-glow"
      >
        <div className="absolute inset-x-2 top-2 h-1 rounded-full bg-cool" />
        <div className="absolute inset-x-2 top-5 h-1 rounded-full bg-frost-2/30" />
        <div className="absolute inset-x-3 bottom-3 h-12 rounded-sm bg-cool/25 border border-cool/40" />
      </motion.div>
      {/* pipes */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none">
        <motion.path
          d="M 320 80 Q 320 150, 200 200 T 80 220"
          stroke="rgba(108,195,255,0.5)"
          strokeWidth="3"
          strokeDasharray="4 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        <motion.path
          d="M 340 80 Q 360 180, 250 240"
          stroke="rgba(255,180,92,0.45)"
          strokeWidth="3"
          strokeDasharray="4 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.2em] text-frost-2/55">
        Wall-mount combi boiler · live
      </div>
    </div>
  )
}

function ACInstallMock() {
  return (
    <div className="bg-gradient-to-br from-ink-2 to-ink-3 p-6 aspect-[4/3] relative overflow-hidden">
      <div className="absolute inset-6 border border-line rounded-md" />
      {/* outdoor unit */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 h-24 w-32 rounded-md bg-ink border border-line">
        <div className="absolute inset-3 rounded-sm border border-frost-2/15 grid grid-cols-3 gap-1 p-1">
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className="bg-cool/30 rounded-[1px]"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </div>
      </div>
      {/* swirling cool air */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none">
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx="200"
            cy="180"
            r={30 + i * 25}
            stroke="rgba(108,195,255,0.3)"
            strokeWidth="1"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.6, 0], scale: [0.6, 1.4, 1.6] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </svg>
      <div className="absolute top-6 left-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-cool">
        <span className="h-1.5 w-1.5 rounded-full bg-cool animate-pulse" />
        Cooling cycle · 72°F target
      </div>
    </div>
  )
}

function FurnaceTuneupMock() {
  return (
    <div className="bg-gradient-to-br from-ink-2 to-ink-3 p-6 aspect-[4/3] relative overflow-hidden">
      <div className="absolute inset-6 border border-line rounded-md" />
      <div className="absolute top-10 left-10 right-10 grid grid-cols-12 gap-1">
        {[...Array(36)].map((_, i) => (
          <motion.div
            key={i}
            className="h-3 rounded-sm bg-heat-2"
            initial={{ opacity: 0.15 }}
            whileInView={{ opacity: [0.15, 0.85, 0.4] }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: i * 0.03, ease: 'easeOut' }}
          />
        ))}
      </div>
      <div className="absolute bottom-8 left-6 right-6">
        <div className="flex items-baseline justify-between mb-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-frost-2/55">Burner output</span>
          <span className="font-display text-2xl text-heat">98%</span>
        </div>
        <div className="h-1 bg-frost-2/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '98%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-gradient-to-r from-heat to-heat-2"
          />
        </div>
      </div>
    </div>
  )
}

const projects = [
  { url: 'jobs/0421 · wall-mount combi install', title: 'Wall-mount combi boiler swap', tag: 'Boiler', area: 'Westside', mock: <BoilerSwapMock /> },
  { url: 'jobs/0388 · 16 SEER2 condenser', title: 'Saturday A/C rescue + condenser swap', tag: 'A/C', area: 'Clark County', mock: <ACInstallMock /> },
  { url: 'jobs/0413 · annual tune-up + warranty repair', title: 'Furnace tune-up with warranty repair', tag: 'Furnace', area: 'North end', mock: <FurnaceTuneupMock /> },
]

export default function Work() {
  return (
    <section id="work" className="relative py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-6 text-xs uppercase tracking-[0.28em] text-frost-2/55">
                <span className="h-px w-10 bg-frost-2/40" />
                Recent work
              </div>
            </Reveal>
            <RevealText
              as="h2"
              text="From the field, this week."
              className="font-display font-light leading-[0.95] tracking-tight text-[clamp(40px,6vw,96px)]"
            />
          </div>
          <Reveal delay={0.2}>
            <p className="text-frost-2/65 max-w-sm">
              A sample of recent jobs across central Ohio — every install logged,
              photographed, and warrantied.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.url}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-line overflow-hidden bg-ink-2"
            >
              <WindowChrome url={p.url} />
              {p.mock}
              <div className="p-5 border-t border-line">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-frost-2/55">
                  <span>{p.tag}</span>
                  <span>{p.area}</span>
                </div>
                <h3 className="mt-3 font-display text-xl leading-snug">{p.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
