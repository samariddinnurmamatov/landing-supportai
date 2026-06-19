import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { cn } from '#/lib/utils'

/** Formats with space thousands separators + Uzbek decimal comma. */
function formatNumber(n: number, decimals: number) {
  const fixed = n.toFixed(decimals)
  const [intPart, fracPart] = fixed.split('.')
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return fracPart ? `${grouped},${fracPart}` : grouped
}

/** IntersectionObserver-driven number that eases up from 0 when scrolled into view. */
export function AnimatedCounter({
  value,
  duration = 1.8,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}: {
  value: number
  duration?: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf = 0
    let startTime = 0
    const step = (now: number) => {
      if (!startTime) startTime = now
      const t = Math.min((now - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(value * eased)
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {formatNumber(display, decimals)}
      {suffix}
    </span>
  )
}
