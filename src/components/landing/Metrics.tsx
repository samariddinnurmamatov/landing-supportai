import { motion } from 'framer-motion'
import {
  AnimatedCounter,
  GlassCard,
  GradientOrb,
  SectionHeading,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from './primitives'

interface Metric {
  value: number
  prefix?: string
  suffix?: string
  label: string
}

const METRICS: Metric[] = [
  { value: 3, prefix: '<', suffix: ' s', label: 'O‘rtacha javob vaqti' },
  { value: 37, prefix: '+', suffix: '%', label: 'O‘rtacha sotuv o‘sishi' },
  { value: 92, suffix: '%', label: 'Avtomatik javoblar' },
  { value: 1200, suffix: '+', label: 'Kunlik suhbatlar' },
  { value: 24, suffix: '/7', label: 'To‘xtovsiz ishlash' },
  { value: 68, suffix: '%', label: 'Tejalgan ish vaqti' },
]

export function Metrics() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <GradientOrb color="secondary" className="-right-24 top-0" size={380} />
      <div className="page-wrap flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Natijalar"
          title={
            <>
              Raqamlar bilan <span className="text-gradient">isbotlangan</span>
            </>
          }
          subtitle="Support AI’dan foydalanayotgan do‘konlarning o‘rtacha ko‘rsatkichlari."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3"
        >
          {METRICS.map((m) => (
            <motion.div key={m.label} variants={staggerItem}>
              <GlassCard className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center sm:p-7">
                <span className="font-heading text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl">
                  <AnimatedCounter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                  />
                </span>
                <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                  {m.label}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
