import { Instagram, Send, Facebook, MessageCircle, Globe, Phone } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'

interface Integration {
  label: string
  icon: LucideIcon
  soon?: boolean
}

const INTEGRATIONS: Integration[] = [
  { label: 'Instagram', icon: Instagram },
  { label: 'Telegram', icon: Send },
  { label: 'Meta Business', icon: Facebook },
  { label: 'WhatsApp', icon: MessageCircle, soon: true },
  { label: 'Veb-sayt', icon: Globe, soon: true },
  { label: 'Telefon', icon: Phone, soon: true },
]

export function Integrations() {
  return (
    <section id="integrations" className="relative py-16 sm:py-20">
      <div className="page-wrap flex flex-col items-center gap-10">
        <SectionHeading
          eyebrow="Integratsiyalar"
          title={
            <>
              Sevimli kanallaringiz bilan <span className="text-gradient">ulanadi</span>
            </>
          }
          subtitle="Bugun Instagram va Telegram. Tez orada yana ko‘proq kanal."
        />

        <Reveal className="w-full">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {INTEGRATIONS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface/70 px-4 py-3 backdrop-blur transition-colors hover:border-primary/30"
              >
                <span
                  className={
                    item.soon
                      ? 'grid h-9 w-9 place-items-center rounded-lg bg-surface-2 text-muted-foreground'
                      : 'grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-white'
                  }
                >
                  <item.icon className="h-4.5 w-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  {item.soon && (
                    <p className="text-[11px] font-medium text-accent">Tez orada</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
