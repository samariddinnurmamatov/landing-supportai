import { motion } from 'framer-motion'
import { XCircle, CheckCircle2 } from 'lucide-react'
import { GlassCard, GradientOrb, SectionHeading, staggerContainer, staggerItem, viewportOnce } from './primitives'

const WITHOUT = [
  'Mijozlar yarim kechada yozadi — javob faqat ertalab',
  'Har bir savolga qo‘lda javob berish charchatadi',
  'Band paytda buyurtmalar e’tibordan chetda qoladi',
  'Bir xil savollarga kuniga 100 marta javob berasiz',
  'Dam olish kunlari va bayramlarda savdo to‘xtaydi',
  'Operatorga oylik to‘lash qimmatga tushadi',
]

const WITH = [
  'Sekundlar ichida avtomatik javob — tunda ham',
  'AI minglab suhbatni bir vaqtda olib boradi',
  'Har bir buyurtma qayd etiladi va eslatiladi',
  'Ko‘p beriladigan savollarga aniq, tayyor javob',
  '24/7/365 — bayramlarda ham sotuv davom etadi',
  'Operator narxining bir qismiga to‘liq avtomatlashtirish',
]

export function Comparison() {
  return (
    <section id="problem" className="relative overflow-hidden py-20 sm:py-28">
      <GradientOrb color="primary" className="-left-24 top-10" size={360} />
      <div className="page-wrap flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Muammo va Yechim"
          title={
            <>
              Qo‘lda javob berishni <span className="text-gradient">bas qiling</span>
            </>
          }
          subtitle="Bitta band kun — bu o‘nlab yo‘qotilgan buyurtma. Support AI shu farqni yopadi."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid w-full gap-6 lg:grid-cols-2"
        >
          {/* Without */}
          <motion.div variants={staggerItem}>
            <GlassCard gradientBorder={false} className="h-full border-destructive/20 p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-destructive/15 text-destructive">
                  <XCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">Support AI’siz</h3>
                  <p className="text-xs text-muted-foreground">Bugungi og‘riqlar</p>
                </div>
              </div>
              <ul className="flex flex-col gap-3.5">
                {WITHOUT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <XCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-destructive/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          {/* With */}
          <motion.div variants={staggerItem}>
            <GlassCard className="relative h-full p-6 shadow-card sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">Support AI bilan</h3>
                  <p className="text-xs text-muted-foreground">Yangi haqiqat</p>
                </div>
              </div>
              <ul className="flex flex-col gap-3.5">
                {WITH.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
