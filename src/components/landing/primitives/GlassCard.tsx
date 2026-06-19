import { cn } from '#/lib/utils'
import type { HTMLAttributes } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the gradient hairline border. */
  gradientBorder?: boolean
}

/** Glassmorphism container with an optional gradient hairline border. */
export function GlassCard({
  children,
  className,
  gradientBorder = true,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass rounded-2xl',
        gradientBorder && 'glass-border',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
