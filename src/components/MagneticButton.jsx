import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'heat',
  className = '',
  target,
  rel,
  ariaLabel,
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.6 })

  const handleMouse = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    x.set((mx - cx) * 0.25)
    y.set((my - cy) * 0.35)
    ref.current.style.setProperty('--mx', `${mx}px`)
    ref.current.style.setProperty('--my', `${my}px`)
  }
  const reset = () => {
    x.set(0); y.set(0)
  }

  const base = 'btn-magnetic relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[15px] font-semibold tracking-tight transition-colors duration-300 will-change-transform'
  const variants = {
    heat: 'bg-heat-2 text-ink hover:bg-heat heat-glow',
    cool: 'bg-cool text-ink hover:bg-cool-2 hover:text-frost cool-glow',
    ghost: 'bg-transparent text-frost border border-line hover:border-frost/40',
    light: 'bg-frost text-ink hover:bg-frost-2',
  }

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} target={target} rel={rel} aria-label={ariaLabel} className="inline-block">
        {inner}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className="inline-block">
      {inner}
    </button>
  )
}
