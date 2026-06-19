import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, viewportOnce } from './variants'

/**
 * Scroll-reveal wrapper. Renders hidden on the server, fades + rises into view
 * once when scrolled to. `as` lets callers reveal a semantic element.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
