import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { EASE, GridOverlay, viewportOnce } from './primitives'

export function FinalCta() {
  return (
    <section id="cta" className="relative py-20 sm:py-28">
      <div className="page-wrap">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] px-6 py-16 text-center shadow-card sm:px-12 sm:py-20"
          style={{ background: 'var(--gradient-cta)' }}
        >
          <GridOverlay className="opacity-40" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.25), transparent 55%)',
            }}
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Bugun boshlang
            </span>
            <h2 className="font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl">
              Mijozlaringiz allaqachon yozyapti. AI javob bersin.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Bir necha daqiqada ulang va birinchi avtomatik buyurtmangizni bugun
              qabul qiling. Hech qanday texnik bilim shart emas.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-white text-base font-semibold text-[#1a1130] shadow-lg hover:bg-white/90"
              >
                <a href="#" className="group">
                  Bepul sinab ko‘rish
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-base font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                <a href="#demo">Demo ko‘rish</a>
              </Button>
            </div>

            <p className="text-xs text-white/70">
              Kredit karta talab qilinmaydi · 14 kun bepul · Istalgan vaqtda bekor qiling
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
