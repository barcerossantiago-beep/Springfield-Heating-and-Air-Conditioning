const items = [
  'Furnace Repair',
  'A/C Install',
  'Boiler Service',
  'Heat Pumps',
  'Tune-Ups',
  'Mini-Splits',
  'Same-Day Service',
  'Indoor Air Quality',
  'Thermostats',
  'Duct Cleaning',
  '24/7 Emergency',
  'Financing Available',
]

function Dot() {
  return (
    <span className="mx-8 inline-flex items-center justify-center">
      <span className="h-2 w-2 rounded-full bg-heat-2" />
    </span>
  )
}

export default function Marquee() {
  const row = (
    <div className="flex items-center shrink-0">
      {items.map((it) => (
        <span key={it} className="flex items-center shrink-0">
          <span className="font-display text-[clamp(28px,4vw,68px)] font-light tracking-tight whitespace-nowrap text-frost-2">
            {it}
          </span>
          <Dot />
        </span>
      ))}
    </div>
  )
  return (
    <div className="relative py-12 border-y border-line overflow-hidden bg-ink-2/60">
      <div className="marquee-track">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-ink to-transparent" />
    </div>
  )
}
