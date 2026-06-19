import { Link2, SlidersHorizontal, Rocket, LineChart } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'

interface Step {
  icon: LucideIcon
  title: string
  description: string
}

const STEPS: Step[] = [
  {
    icon: Link2,
    title: 'Ulang',
    description: 'Instagram yoki Telegram akkauntingizni bir necha bosishda ulang. Kod yozish shart emas.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Sozlang',
    description: 'Mahsulot, narx va ko‘p beriladigan savollarni AI’ga o‘rgating. 5 daqiqa yetarli.',
  },
  {
    icon: Rocket,
    title: 'Ishga tushiring',
    description: 'AI mijozlarga o‘zbek tilida javob bera boshlaydi va buyurtmalarni qabul qiladi.',
  },
  {
    icon: LineChart,
    title: 'Kuzating',
    description: 'Buyurtmalar, suhbatlar va sotuv statistikasini yagona dashboardda ko‘ring.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="relative py-20 sm:py-28">
      <div className="page-wrap flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Qanday ishlaydi"
          title={
            <>
              4 qadamda <span className="text-gradient">ishga tayyor</span>
            </>
          }
          subtitle="Texnik bilim talab qilinmaydi. Bugun ulang — bugun sotuvni boshlang."
        />

        <div className="relative grid w-full gap-10 md:grid-cols-4">
          {/* connector line (desktop) */}
          <div
            aria-hidden
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-gradient-primary opacity-50 md:block"
          />

          {STEPS.map((step, i) => (
            <Reveal
              key={step.title}
              delay={i * 0.1}
              className="relative flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-border bg-surface text-primary-foreground glow-primary">
                <span className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-90" />
                <step.icon className="relative h-6 w-6 text-white" />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border border-border bg-surface-2 text-xs font-bold text-foreground">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
