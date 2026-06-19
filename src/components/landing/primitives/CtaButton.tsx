import type { ComponentProps } from 'react'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'

/** Primary gradient call-to-action built on the shadcn Button. */
export function CtaButton({ className, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button
      className={cn(
        'bg-gradient-cta cta-sheen border-0 font-semibold text-white shadow-[0_12px_34px_-12px_rgba(124,58,237,0.75)] hover:opacity-95 hover:shadow-[0_16px_44px_-12px_rgba(124,58,237,0.85)]',
        className,
      )}
      {...props}
    />
  )
}
