import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { cn } from '#/lib/utils'
import { Button } from '#/components/ui/button'
import {
  CtaButton,
  GradientOrb,
  SectionHeading,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from './primitives'

interface Plan {
  name: string
  tagline: string
  price: string
  period?: string
  features: string[]
  cta: string
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Boshlang‘ich',
    tagline: 'Yangi do‘konlar uchun',
    price: '99 000',
    period: "so‘m / oy",
    features: [
      '1 ta kanal (Instagram yoki Telegram)',
      'Oyiga 500 ta suhbat',
      'Asosiy AI javoblari',
      'Buyurtmalar dashboardi',
      'Email orqali qo‘llab-quvvatlash',
    ],
    cta: 'Boshlash',
  },
  {
    name: 'Biznes',
    tagline: 'O‘sayotgan bizneslar uchun',
    price: '249 000',
    period: "so‘m / oy",
    features: [
      'Instagram + Telegram birga',
      'Oyiga 5 000 ta suhbat',
      'AI javoblari + buyurtma qabul qilish',
      'Operatorga avtomatik uzatish',
      'Sotuv tahlili va statistika',
      'Ustuvor qo‘llab-quvvatlash',
    ],
    cta: 'Tanlash',
    highlighted: true,
  },
  {
    name: 'Korxona',
    tagline: 'Yirik jamoalar uchun',
    price: 'Kelishuv',
    period: 'asosida',
    features: [
      'Cheksiz kanal va suhbatlar',
      'Maxsus integratsiyalar (CRM, ERP)',
      'Shaxsiy menejer',
      'SLA kafolati',
      'Jamoa uchun rollar va ruxsatlar',
    ],
    cta: 'Bog‘lanish',
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden py-20 sm:py-28">
      <GradientOrb color="primary" className="right-0 top-20" size={400} />
      <div className="page-wrap flex flex-col items-center gap-10">
        <SectionHeading
          eyebrow="Narxlar"
          title={
            <>
              Biznesingizga mos <span className="text-gradient">tarif</span>
            </>
          }
          subtitle="Yashirin to‘lovlarsiz. Istalgan vaqtda tarifni o‘zgartiring yoki bekor qiling."
        />

        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
          <Sparkles className="h-4 w-4" />
          Yillik to‘lovda 2 oy bepul
        </span>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid w-full items-stretch gap-6 lg:grid-cols-3"
        >
          {PLANS.map((plan) => (
            <motion.div
              key={plan.name}
              variants={staggerItem}
              className={cn('relative', plan.highlighted && 'lg:-mt-4 lg:mb-4')}
            >
              <div
                className={cn(
                  'glass relative flex h-full flex-col rounded-2xl p-7',
                  plan.highlighted
                    ? 'glass-border shadow-card glow-primary'
                    : 'border border-border',
                )}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-primary px-4 py-1 text-xs font-bold text-white shadow-[0_8px_22px_-8px_rgba(124,58,237,0.9)]">
                    Eng ko‘p tanlangan
                  </span>
                )}

                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.tagline}</p>
                </div>

                <div className="mt-5 flex items-end gap-1.5">
                  <span
                    className={cn(
                      'font-heading text-4xl font-extrabold tracking-tight',
                      plan.highlighted ? 'text-gradient' : 'text-foreground',
                    )}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="pb-1 text-sm text-muted-foreground">{plan.period}</span>
                  )}
                </div>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {plan.highlighted ? (
                    <CtaButton asChild size="lg" className="w-full">
                      <a href="#cta">{plan.cta}</a>
                    </CtaButton>
                  ) : (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="w-full border-border bg-surface/60 font-semibold hover:bg-surface-2 hover:text-foreground"
                    >
                      <a href="#cta">{plan.cta}</a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
