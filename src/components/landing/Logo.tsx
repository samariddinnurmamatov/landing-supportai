import { cn } from '#/lib/utils'

/** Lightning-bolt brand mark, optionally with the "Support AI" wordmark. */
export function Logo({
  withWordmark = true,
  className,
}: {
  withWordmark?: boolean
  className?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-[0_8px_22px_-8px_rgba(124,58,237,0.8)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden focusable="false">
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" fill="white" />
        </svg>
      </span>
      {withWordmark && (
        <span className="font-heading text-lg font-extrabold tracking-tight text-foreground">
          Support<span className="text-gradient"> AI</span>
        </span>
      )}
    </span>
  )
}
