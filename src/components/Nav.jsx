import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BUSINESS, callHref } from '../lib/constants'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#why', label: 'Why us' },
  { href: '#work', label: 'Work' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`flex items-center justify-between rounded-full pl-5 pr-2 py-2 transition-all ${scrolled ? 'glass' : ''}`}
        >
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="relative h-9 w-9 rounded-full bg-gradient-to-br from-cool to-heat-2 grid place-items-center overflow-hidden">
              <span className="absolute inset-0 bg-ink opacity-40" />
              <span className="relative font-display font-semibold text-base">S</span>
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-[15px]">Springfield</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-frost-2/60">Heating & Air</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm text-frost-2/75 hover:text-frost transition-colors rounded-full"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={callHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-heat-2 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-heat transition-colors heat-glow"
            >
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inset-0 rounded-full bg-ink/70" />
                <span className="relative rounded-full h-2 w-2 bg-ink" />
              </span>
              {BUSINESS.phoneDisplay}
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              className="md:hidden h-10 w-10 grid place-items-center rounded-full glass"
              onClick={() => setOpen(!open)}
            >
              <span className={`block h-px w-4 bg-frost transition ${open ? 'rotate-45 translate-y-px' : '-translate-y-1'}`} />
              <span className={`block h-px w-4 bg-frost transition ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden mt-3 glass rounded-2xl p-4 flex flex-col gap-1"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 text-sm text-frost-2/80 hover:bg-white/5 rounded-xl"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={callHref}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-heat-2 px-5 py-3 text-sm font-semibold text-ink"
              >
                Call {BUSINESS.phoneDisplay}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
