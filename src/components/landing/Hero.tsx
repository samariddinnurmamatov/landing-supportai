import { motion } from 'framer-motion'
import { ArrowRight, Play, Star, Store, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { Button } from '#/components/ui/button'
import {
  ChatBubble,
  CtaButton,
  GradientOrb,
  GridOverlay,
  EASE,
} from './primitives'
import { ChatHeader, NotificationCard, ProductThumb } from './MockChrome'

const TRUST = [
  { icon: Star, label: '4.9/5 baho' },
  { icon: Store, label: '500+ do‘kon' },
  { icon: ShieldCheck, label: 'Rasmiy & xavfsiz API' },
]

/** Short scripted conversation shown inside the hero phone. */
const HERO_CHAT: { side: 'in' | 'out'; text: string; product?: boolean }[] = [
  { side: 'in', text: 'Salom! Bu charm sumka hali bormi? 👜' },
  { side: 'out', text: 'Ha, mavjud! Mana hozirgi rang:', product: true },
  { side: 'in', text: 'Zo‘r, olaman 🙌' },
  { side: 'out', text: 'Ajoyib! Manzilingizni yuboring — bugun jo‘nataman 📦' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip pb-20 pt-28 sm:pb-28 sm:pt-32"
    >
      <GridOverlay />
      <GradientOrb color="primary" className="-left-20 -top-10" size={460} />
      <GradientOrb color="secondary" className="-right-16 top-24" size={420} delay={3} />
      <GradientOrb color="accent" className="bottom-0 left-1/3" size={360} delay={6} />

      <div className="page-wrap grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(16,185,129,0.7)]" />
            O‘zbek tilidagi #1 AI sotuvchi
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
            className="mt-6 font-heading text-4xl font-extrabold leading-[1.07] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Instagram va Telegramda{' '}
            <span className="text-gradient">AI sotuvchingiz</span> hech qachon uxlamaydi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Support AI mijozlaringizga soniyalarda javob beradi, savollarni hal qiladi
            va buyurtmalarni o‘zi qabul qiladi — kechayu kunduz, dam olishsiz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.19 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <CtaButton asChild size="lg" className="text-base">
              <a href="#cta" className="group">
                Bepul boshlash
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </CtaButton>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border bg-surface/60 text-base font-semibold hover:bg-surface-2 hover:text-foreground"
            >
              <a href="#demo">
                <Play className="h-4 w-4" />
                Demo ko‘rish
              </a>
            </Button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start"
          >
            {TRUST.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
              >
                <Icon className="h-4 w-4 text-accent" />
                {label}
              </li>
            ))}
            <li className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
              <span aria-hidden>🇺🇿</span> O‘zbek tilida
            </li>
          </motion.ul>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          {/* Phone with live AI chat */}
          <div className="glass glass-border relative z-10 overflow-hidden rounded-[2.2rem] border border-border p-2 shadow-card">
            <div className="overflow-hidden rounded-[1.8rem]">
              <ChatHeader
                channel="instagram"
                name="Sizning do‘koningiz"
                status="Faol · AI javob bermoqda"
                initials="SD"
              />
              <div className="flex flex-col gap-2.5 bg-background px-3.5 py-4">
                {HERO_CHAT.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.6 + i * 0.45 }}
                    className="flex flex-col gap-2"
                  >
                    {m.product && (
                      <div className="flex justify-end">
                        <ProductThumb
                          emoji="👜"
                          label="Charm sumka"
                          price="349 000 so‘m"
                          className="aspect-[4/5] w-28"
                        />
                      </div>
                    )}
                    <ChatBubble side={m.side} mono={m.side === 'out'}>
                      {m.text}
                    </ChatBubble>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Instagram notification */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: -10 }}
            animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
            transition={{
              default: { duration: 0.6, ease: EASE, delay: 0.7 },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 },
            }}
            className="absolute -left-6 top-16 z-20 hidden w-56 sm:block"
          >
            <NotificationCard
              channel="instagram"
              title="Instagram · Direct"
              message="yangi_mijoz: Salom, narxi qancha? 😊"
            />
          </motion.div>

          {/* Floating Telegram notification */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
            transition={{
              default: { duration: 0.6, ease: EASE, delay: 1 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 },
            }}
            className="absolute -right-6 top-44 z-20 hidden w-56 sm:block"
          >
            <NotificationCard
              channel="telegram"
              title="Telegram"
              message="Buyurtma #1294 qabul qilindi ✅"
            />
          </motion.div>

          {/* "+1 buyurtma" toast */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              default: { duration: 0.5, ease: EASE, delay: 1.4 },
              y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
            }}
            className="absolute -bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-border bg-surface/90 px-4 py-2.5 shadow-card backdrop-blur"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/15 text-accent">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-foreground">+1 buyurtma</p>
              <p className="text-[11px] text-muted-foreground">hozirgina · 349 000 so‘m</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
