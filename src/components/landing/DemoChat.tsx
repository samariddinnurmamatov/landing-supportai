import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { ChatBubble, SectionHeading, TypingDots } from './primitives'
import {
  ChatHeader,
  MessageInputBar,
  ProductThumb,
  type Channel,
} from './MockChrome'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'

interface Product {
  emoji: string
  label: string
  price?: string
}

interface Message {
  side: 'in' | 'out'
  text?: string
  products?: Product[]
  /** ms the typing indicator shows before an outgoing message */
  typing?: number
  /** ms before an incoming message appears */
  delay?: number
}

interface Scenario {
  id: string
  label: string
  channel: Channel
  name: string
  initials: string
  status: string
  script: Message[]
}

const SCENARIOS: Scenario[] = [
  {
    id: 'kiyim',
    label: 'Kiyim do‘koni',
    channel: 'instagram',
    name: 'Dilnoza Butik',
    initials: 'DB',
    status: 'Faol · odatda darrov javob beradi',
    script: [
      { side: 'in', text: 'Assalomu alaykum, bu ko‘ylak hali bormi? 😍', delay: 500 },
      {
        side: 'out',
        text: 'Va alaykum assalom! Ha, mavjud 🌸 Mana hozirgi variant:',
        products: [{ emoji: '👗', label: 'Yozgi ko‘ylak', price: '199 000' }],
        typing: 1300,
      },
      { side: 'in', text: 'M o‘lcham bormi? Narxi qancha?', delay: 900 },
      { side: 'out', text: 'M o‘lcham bor ✅ Narxi 199 000 so‘m. Yetkazib berish bepul 🚚', typing: 1200 },
      { side: 'in', text: 'Zo‘r, olaman 🙌', delay: 900 },
      { side: 'out', text: 'Ajoyib! Ism va telefon raqamingizni qoldiring — buyurtmani rasmiylashtiraman 📝', typing: 1200 },
    ],
  },
  {
    id: 'texnika',
    label: 'Elektronika',
    channel: 'telegram',
    name: 'Tex Market',
    initials: 'TM',
    status: 'onlayn',
    script: [
      { side: 'in', text: 'Salom, konditsioner narxi qancha?', delay: 500 },
      {
        side: 'out',
        text: '12-li split konditsioner — 3 200 000 so‘m. O‘rnatish xizmati bilan 🔧',
        products: [{ emoji: '❄️', label: 'Split 12', price: '3 200 000' }],
        typing: 1300,
      },
      { side: 'in', text: 'Muzlatgich ham bormi?', delay: 900 },
      { side: 'out', text: 'Ha, 15 dan ortiq model bor. Byudjetingiz qancha edi? Eng mosini tanlab beraman 👍', typing: 1300 },
      { side: 'in', text: '5 mln gacha', delay: 800 },
      { side: 'out', text: 'Zo‘r! Shu narx oralig‘ida 3 ta eng yaxshi variant bor — hozir yuboraman 🙌', typing: 1200 },
    ],
  },
  {
    id: 'kosmetika',
    label: 'Kosmetika',
    channel: 'instagram',
    name: 'Go‘zal Kosmetika',
    initials: 'GK',
    status: 'Faol',
    script: [
      { side: 'in', text: 'Bu krem mening terimga mosmi?', delay: 500 },
      {
        side: 'out',
        text: 'Salom 💕 Bu krem quruq va aralash teri uchun ideal — tarkibida gialuron kislotasi bor ✨',
        products: [{ emoji: '🧴', label: 'Namlovchi krem', price: '89 000' }],
        typing: 1300,
      },
      { side: 'in', text: 'Allergiyam bor, xavfsizmi?', delay: 900 },
      { side: 'out', text: 'Tarkibida parfyum va paraben yo‘q 🌿 Sezgir teri uchun ham mos. Patch-test tavsiya qilamiz 😊', typing: 1400 },
      { side: 'in', text: 'Rahmat! 2 ta olaman', delay: 800 },
      { side: 'out', text: 'Ajoyib tanlov! 🎁 2 ta olsangiz yetkazish bepul. Manzilingizni yozib qoldirasizmi?', typing: 1200 },
    ],
  },
]

function ProductRow({ products }: { products: Product[] }) {
  return (
    <div className="flex justify-end gap-2">
      {products.map((p) => (
        <ProductThumb
          key={p.label}
          emoji={p.emoji}
          label={p.label}
          price={p.price ? `${p.price} so‘m` : undefined}
          className="aspect-[4/5] w-28"
        />
      ))}
    </div>
  )
}

function ChatPlayer({ scenario }: { scenario: Scenario }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inView = useInView(rootRef, { amount: 0.4 })
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!inView) return
    setShown(0)
    setTyping(false)
    const timers: ReturnType<typeof setTimeout>[] = []
    const { script } = scenario
    let i = 0

    const next = () => {
      if (i >= script.length) return
      const msg = script[i]
      if (msg.side === 'out') {
        setTyping(true)
        timers.push(
          setTimeout(() => {
            setTyping(false)
            setShown(() => i + 1)
            i += 1
            timers.push(setTimeout(next, 650))
          }, msg.typing ?? 1200),
        )
      } else {
        timers.push(
          setTimeout(() => {
            setShown(() => i + 1)
            i += 1
            timers.push(setTimeout(next, 600))
          }, msg.delay ?? 500),
        )
      }
    }

    timers.push(setTimeout(next, 450))
    return () => timers.forEach(clearTimeout)
  }, [inView, scenario])

  // keep the conversation scrolled to the latest message
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [shown, typing])

  return (
    <div ref={rootRef}>
      <ChatHeader
        channel={scenario.channel}
        name={scenario.name}
        status={scenario.status}
        initials={scenario.initials}
      />
      <div
        ref={scrollRef}
        className="no-scrollbar flex h-[360px] flex-col gap-2.5 overflow-y-auto bg-background px-3.5 py-4"
      >
        <AnimatePresence initial={false}>
          {scenario.script.slice(0, shown).map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-2"
            >
              {m.products && <ProductRow products={m.products} />}
              {m.text && (
                <ChatBubble side={m.side} mono={m.side === 'out'}>
                  {m.text}
                </ChatBubble>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {typing && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end"
          >
            <div className="rounded-2xl rounded-br-md bg-surface-2 px-3.5 py-2.5 text-muted-foreground">
              <TypingDots />
            </div>
          </motion.div>
        )}
      </div>
      <MessageInputBar channel={scenario.channel} />
    </div>
  )
}

export function DemoChat() {
  return (
    <section id="demo" className="relative py-20 sm:py-28">
      <div className="page-wrap flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Jonli demo"
          title={
            <>
              Support AI <span className="text-gradient">qanday javob beradi</span>
            </>
          }
          subtitle="Haqiqiy suhbatlar. Tarmoqni tanlang va AI sotuvchini ish jarayonida ko‘ring."
        />

        <Tabs defaultValue={SCENARIOS[0].id} className="flex w-full max-w-md flex-col items-center">
          <TabsList className="flex h-auto flex-wrap justify-center gap-1.5 rounded-2xl border border-border bg-surface/60 p-1.5 backdrop-blur">
            {SCENARIOS.map((s) => (
              <TabsTrigger
                key={s.id}
                value={s.id}
                className="rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {s.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {SCENARIOS.map((scenario) => (
            <TabsContent key={scenario.id} value={scenario.id} className="mt-8 w-full">
              <div className="glass glass-border overflow-hidden rounded-[2rem] border border-border p-2 shadow-card">
                <div className="overflow-hidden rounded-[1.6rem]">
                  <ChatPlayer scenario={scenario} />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
