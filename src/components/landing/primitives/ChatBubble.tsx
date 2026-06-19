import type { ReactNode } from 'react'
import { cn } from '#/lib/utils'

/** Three bouncing dots indicating "typing…". */
export function TypingDots({ className }: { className?: string }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1', className)}
      role="status"
      aria-label="yozmoqda"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-current"
          style={{
            animation: 'typing-bounce 1.2s infinite ease-in-out',
            animationDelay: `${i * 0.16}s`,
          }}
        />
      ))}
    </span>
  )
}

/**
 * A single chat message.
 * side="in" → incoming customer message (left, surface)
 * side="out" → outgoing AI reply (right, gradient)
 */
export function ChatBubble({
  side = 'in',
  children,
  mono = false,
  className,
}: {
  side?: 'in' | 'out'
  children: ReactNode
  mono?: boolean
  className?: string
}) {
  const isOut = side === 'out'
  return (
    <div className={cn('flex w-full', isOut ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed shadow-sm',
          isOut
            ? 'rounded-br-md bg-gradient-primary text-primary-foreground'
            : 'rounded-bl-md bg-surface-2 text-foreground',
          mono && 'font-mono text-[12.5px]',
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}
