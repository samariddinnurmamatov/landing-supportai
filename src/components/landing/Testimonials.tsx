import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import {
  GlassCard,
  SectionHeading,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from './primitives'

interface Testimonial {
  name: string
  handle: string
  category: string
  initials: string
  quote: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Dilnoza Karimova',
    handle: '@dilnoza_butik',
    category: 'Kiyim-kechak',
    initials: 'DK',
    quote:
      'Tunda kelgan buyurtmalar endi yo‘qolmaydi. Support AI hammasiga darrov javob beradi — bir oyda sotuvim 40% oshdi.',
  },
  {
    name: 'Sardor Tursunov',
    handle: '@tex_market_uz',
    category: 'Elektronika',
    initials: 'ST',
    quote:
      'Mijozlar narx va xususiyatlarni so‘rayveradi. AI hammasini o‘zi tushuntiradi, men esa faqat tayyor buyurtmani jo‘nataman.',
  },
  {
    name: 'Kamola Yusupova',
    handle: '@gozal_kosmetika',
    category: 'Kosmetika',
    initials: 'KY',
    quote:
      'Ilgari bitta operator yetishmasdi. Hozir Support AI deyarli 3 operator ishini bajaryapti — tejagan pulim o‘zini qopladi.',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28">
      <div className="page-wrap flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Mijozlar fikri"
          title={
            <>
              Do‘konlar <span className="text-gradient">Support AI’ni</span> tanladi
            </>
          }
          subtitle="O‘zbekistondagi yuzlab biznes Support AI bilan sotuvni avtomatlashtirmoqda."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid w-full gap-6 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.handle} variants={staggerItem}>
              <GlassCard className="flex h-full flex-col gap-5 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-accent" aria-label="5 yulduz">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-7 w-7 text-primary/30" />
                </div>

                <p className="flex-1 text-sm leading-relaxed text-foreground/90">
                  “{t.quote}”
                </p>

                <div className="flex items-center gap-3 border-t border-border pt-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-white">
                    {t.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">{t.handle}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="shrink-0 bg-surface-2 text-xs font-medium text-muted-foreground"
                  >
                    {t.category}
                  </Badge>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
