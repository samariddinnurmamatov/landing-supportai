import type { ReactNode } from 'react'
import {
  ChevronLeft,
  Phone,
  Video,
  Camera,
  Mic,
  Send,
  Smile,
  Paperclip,
  CheckCheck,
} from 'lucide-react'
import { cn } from '#/lib/utils'

export type Channel = 'instagram' | 'telegram'

/** Brand colors of the external platforms (not theme tokens). */
const INSTAGRAM_GRADIENT =
  'linear-gradient(135deg, #feda75 0%, #fa7e1e 25%, #d62976 55%, #962fbf 80%, #4f5bd5 100%)'
const TELEGRAM_GRADIENT = 'linear-gradient(135deg, #2aabee 0%, #229ed9 100%)'

/** Tall phone bezel wrapper with a notch and gradient hairline. */
export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'glass glass-border relative overflow-hidden rounded-[2.2rem] border border-border bg-surface p-2 shadow-card',
        className,
      )}
    >
      <div className="absolute left-1/2 top-3 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/40" />
      <div className="overflow-hidden rounded-[1.7rem] bg-background">{children}</div>
    </div>
  )
}

function Avatar({
  channel,
  initials,
}: {
  channel: Channel
  initials: string
}) {
  const ring = channel === 'instagram' ? INSTAGRAM_GRADIENT : TELEGRAM_GRADIENT
  return (
    <span
      className="grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white"
      style={{ background: ring }}
    >
      {initials}
    </span>
  )
}

/** App header bar styled per platform. */
export function ChatHeader({
  channel,
  name,
  status = 'onlayn',
  initials,
}: {
  channel: Channel
  name: string
  status?: string
  initials: string
}) {
  const isTelegram = channel === 'telegram'
  return (
    <div
      className="flex items-center gap-3 px-3.5 py-3 text-white"
      style={{ background: isTelegram ? TELEGRAM_GRADIENT : 'rgba(20,20,28,0.96)' }}
    >
      <ChevronLeft className="h-5 w-5 shrink-0 opacity-90" />
      <Avatar channel={channel} initials={initials} />
      <div className="min-w-0 flex-1 leading-tight">
        <p className="truncate text-sm font-semibold">{name}</p>
        <p className="truncate text-[11px] text-white/80">{status}</p>
      </div>
      {isTelegram ? (
        <Phone className="h-4.5 w-4.5 opacity-90" />
      ) : (
        <>
          <Phone className="h-4.5 w-4.5 opacity-90" />
          <Video className="ml-3 h-5 w-5 opacity-90" />
        </>
      )}
    </div>
  )
}

/** Gradient product placeholder thumbnail (stands in for a catalog photo). */
export function ProductThumb({
  emoji,
  label,
  price,
  className,
}: {
  emoji: string
  label: string
  price?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative flex flex-col justify-between overflow-hidden rounded-xl border border-border p-2.5',
        className,
      )}
      style={{
        background:
          'linear-gradient(150deg, rgba(124,58,237,0.28), rgba(37,99,235,0.18) 60%, rgba(16,185,129,0.18))',
      }}
    >
      <span className="text-2xl drop-shadow-sm" aria-hidden>
        {emoji}
      </span>
      <div className="mt-2">
        <p className="text-[11px] font-semibold leading-tight text-foreground">{label}</p>
        {price && <p className="text-[11px] font-bold text-accent">{price}</p>}
      </div>
    </div>
  )
}

/** Fake message-composer bar at the bottom of a mock chat. */
export function MessageInputBar({ channel }: { channel: Channel }) {
  const isTelegram = channel === 'telegram'
  return (
    <div className="flex items-center gap-2 border-t border-border bg-surface px-3 py-2.5 text-muted-foreground">
      {isTelegram ? (
        <Paperclip className="h-4.5 w-4.5" />
      ) : (
        <Camera className="h-5 w-5" />
      )}
      <div className="flex-1 rounded-full bg-surface-2 px-3 py-1.5 text-xs text-muted-foreground/70">
        Xabar yozing…
      </div>
      {isTelegram ? (
        <Mic className="h-4.5 w-4.5" />
      ) : (
        <Smile className="h-5 w-5" />
      )}
      <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-white">
        <Send className="h-3.5 w-3.5" />
      </span>
    </div>
  )
}

/** Timestamp + double-check read receipt for an outgoing AI message. */
export function MessageMeta({ time }: { time: string }) {
  return (
    <span className="mt-1 flex items-center justify-end gap-1 pr-1 text-[10px] text-muted-foreground">
      {time}
      <CheckCheck className="h-3 w-3 text-secondary" />
    </span>
  )
}

/** iOS-style push notification banner used in the hero stack. */
export function NotificationCard({
  channel,
  title,
  message,
  time = 'hozir',
  className,
}: {
  channel: Channel
  title: string
  message: string
  time?: string
  className?: string
}) {
  const isTelegram = channel === 'telegram'
  return (
    <div
      className={cn(
        'glass glass-border flex w-full items-start gap-3 rounded-2xl border border-border p-3 shadow-card',
        className,
      )}
    >
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white"
        style={{ background: isTelegram ? TELEGRAM_GRADIENT : INSTAGRAM_GRADIENT }}
      >
        {isTelegram ? (
          <Send className="h-4 w-4" />
        ) : (
          <Camera className="h-4 w-4" />
        )}
      </span>
      <div className="min-w-0 flex-1 leading-tight">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs font-bold text-foreground">{title}</p>
          <span className="shrink-0 text-[10px] text-muted-foreground">{time}</span>
        </div>
        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{message}</p>
      </div>
    </div>
  )
}
