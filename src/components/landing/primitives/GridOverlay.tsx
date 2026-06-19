import { cn } from '#/lib/utils'

/** Subtle SVG grid that fades out radially — used behind the hero. */
export function GridOverlay({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 -z-10 h-full w-full', className)}
      style={{
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 75%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 75%)',
      }}
    >
      <defs>
        <pattern id="support-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path
            d="M44 0H0V44"
            fill="none"
            stroke="rgba(248,248,255,0.06)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#support-grid)" />
    </svg>
  )
}
