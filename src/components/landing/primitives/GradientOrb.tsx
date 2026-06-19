import { cn } from '#/lib/utils'

type OrbColor = 'primary' | 'secondary' | 'accent'

const COLOR_VAR: Record<OrbColor, string> = {
  primary: 'var(--orb-primary)',
  secondary: 'var(--orb-secondary)',
  accent: 'var(--orb-accent)',
}

/** Blurred, slowly-floating glow used to light up section backgrounds. */
export function GradientOrb({
  color = 'primary',
  size = 420,
  blur = 90,
  delay = 0,
  className,
}: {
  color?: OrbColor
  size?: number
  blur?: number
  delay?: number
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute -z-10 rounded-full', className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${COLOR_VAR[color]}, transparent 70%)`,
        filter: `blur(${blur}px)`,
        animation: 'float-orb 16s ease-in-out infinite',
        animationDelay: `${delay}s`,
      }}
    />
  )
}
