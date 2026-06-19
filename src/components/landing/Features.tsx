import { motion } from 'framer-motion'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { Badge } from '#/components/ui/badge'
import { cn } from '#/lib/utils'
import { EASE, GlassCard, SectionHeading } from './primitives'

interface Feature {
  emoji: string
  title: string
  description: string
}

interface FeatureTab {
  id: string
  label: string
  features: Feature[]
  soon?: boolean
}

const TABS: FeatureTab[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    features: [
      { emoji: '💬', title: 'DM avtomatik javob', description: 'Yangi shaxsiy xabarlarga soniyalar ichida o‘zbekcha javob beradi.' },
      { emoji: '📲', title: 'Story reaksiyalari', description: 'Story’ga kelgan javob va reaksiyalarni suhbatga aylantiradi.' },
      { emoji: '🛍️', title: 'Mahsulot tavsiyasi', description: 'Mijoz so‘roviga mos mahsulotni rasm va narx bilan taklif qiladi.' },
      { emoji: '🏷️', title: 'Narx so‘rovlari', description: '“Qancha?” degan komment va DM’larga avtomatik javob qaytaradi.' },
    ],
  },
  {
    id: 'telegram',
    label: 'Telegram',
    features: [
      { emoji: '🤖', title: 'Bot va kanal', description: 'Telegram bot hamda kanalda to‘liq avtomatik sotuvni olib boradi.' },
      { emoji: '📦', title: 'Buyurtma qabul qilish', description: 'Manzil, telefon va miqdorni bosqichma-bosqich so‘rab oladi.' },
      { emoji: '🔔', title: 'Holat eslatmalari', description: 'Mijozga buyurtma qabul qilindi va yetkazilmoqda deb xabar beradi.' },
      { emoji: '👥', title: 'Guruh kuzatuvi', description: 'Guruhdagi savollarni ham payqab, kerakli javobni beradi.' },
    ],
  },
  {
    id: 'ai',
    label: 'AI yadrosi',
    features: [
      { emoji: '🧠', title: 'Kontekstni tushunadi', description: 'Suhbat tarixini eslab, mantiqiy va izchil javoblar beradi.' },
      { emoji: '🇺🇿', title: 'O‘zbekcha ravon', description: 'Lotin, kirill, rus va ingliz tillarida tabiiy muloqot qiladi.' },
      { emoji: '🎯', title: 'Sotuvga yo‘naltirilgan', description: 'Shunchaki javob bermay, mijozni xaridga muloyim undaydi.' },
      { emoji: '🔄', title: 'O‘rganib boradi', description: 'Sizning tuzatishlaringiz va javoblaringizdan o‘rganadi.' },
    ],
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    features: [
      { emoji: '📊', title: 'Jonli statistika', description: 'Suhbatlar, buyurtmalar va konversiyani real vaqtda kuzating.' },
      { emoji: '🗂️', title: 'Yagona inbox', description: 'Barcha kanallar — Instagram va Telegram bitta oynada.' },
      { emoji: '📥', title: 'Eksport', description: 'Buyurtmalar va mijozlar bazasini Excel yoki CSV’ga yuklang.' },
      { emoji: '👤', title: 'Jamoa rollari', description: 'Operatorlar uchun cheklangan ruxsatlar va rollar bering.' },
    ],
  },
  {
    id: 'soon',
    label: 'Tez orada',
    soon: true,
    features: [
      { emoji: '🟢', title: 'WhatsApp integratsiyasi', description: 'WhatsApp Business orqali ham avtomatik sotuv.' },
      { emoji: '🎙️', title: 'Ovozli xabarlar', description: 'Mijozning ovozli xabarini tushunib, javob beradi.' },
      { emoji: '💳', title: 'Chatda to‘lov', description: 'Click va Payme orqali suhbatdan chiqmay to‘lov qabul qilish.' },
      { emoji: '🌐', title: 'Veb-sayt vidjeti', description: 'Saytingizga AI chat oynasini bir qatorda qo‘shing.' },
    ],
  },
]

function FeatureCard({ feature, soon }: { feature: Feature; soon?: boolean }) {
  return (
    <GlassCard
      gradientBorder={false}
      className={cn(
        'group h-full p-5 transition-all hover:-translate-y-1 hover:border-primary/30',
        soon && 'opacity-90',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-2xl">
          {feature.emoji}
        </span>
        {soon && (
          <Badge
            variant="secondary"
            className="bg-surface-2 text-[11px] font-medium text-muted-foreground"
          >
            Tez orada
          </Badge>
        )}
      </div>
      <h3 className="mt-4 font-heading text-base font-bold">{feature.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {feature.description}
      </p>
    </GlassCard>
  )
}

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="page-wrap flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Imkoniyatlar"
          title={
            <>
              Sotuvni avtomatlashtirishning <span className="text-gradient">to‘liq to‘plami</span>
            </>
          }
          subtitle="Har bir kanal uchun maxsus ishlangan funksiyalar. Bittasini tanlang va ko‘ring."
        />

        <Tabs defaultValue="instagram" className="w-full">
          <TabsList className="mx-auto flex h-auto max-w-2xl flex-wrap justify-center gap-1.5 rounded-2xl border border-border bg-surface/60 p-1.5 backdrop-blur">
            {TABS.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-[0_8px_22px_-10px_rgba(124,58,237,0.9)]"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {TABS.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {tab.features.map((feature) => (
                  <FeatureCard key={feature.title} feature={feature} soon={tab.soon} />
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
