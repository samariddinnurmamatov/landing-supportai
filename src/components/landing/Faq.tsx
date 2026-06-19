import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '#/components/ui/accordion'
import { GradientOrb, Reveal, SectionHeading } from './primitives'

const FAQS = [
  {
    q: 'Support AI qaysi tillarda javob beradi?',
    a: 'AI o‘zbek (lotin va kirill), rus hamda ingliz tillarida ravon muloqot qiladi. Mijoz qaysi tilda yozsa, shu tilda javob oladi.',
  },
  {
    q: 'Akkauntimni ulash xavfsizmi?',
    a: 'Ha. Ulanish faqat rasmiy Meta va Telegram API orqali amalga oshiriladi. Parolingiz bizda saqlanmaydi va ma’lumotlaringiz shifrlangan holda himoyalanadi.',
  },
  {
    q: 'AI noto‘g‘ri javob bersa-chi?',
    a: 'Murakkab yoki noaniq holatlarda AI suhbatni avtomatik tarzda operatorga uzatadi. Bundan tashqari, har qanday javobni o‘zingiz tahrirlashingiz va AI’ni o‘rgatishingiz mumkin.',
  },
  {
    q: 'O‘rnatish qancha vaqt oladi?',
    a: 'O‘rtacha 5–10 daqiqa. Kod yozish yoki dasturchi yollash shart emas — barchasi oddiy interfeys orqali bajariladi.',
  },
  {
    q: 'Buyurtmalarni qanday ko‘raman?',
    a: 'Barcha buyurtma va suhbatlar yagona dashboardda yig‘iladi. Ularni filtr qilish, izlash va Excel’ga eksport qilish mumkin.',
  },
  {
    q: 'Bepul sinov muddati bormi?',
    a: 'Ha, 14 kun mutlaqo bepul. Kredit karta talab qilinmaydi — istalgan vaqtda bekor qilishingiz mumkin.',
  },
  {
    q: 'To‘lov qanday amalga oshiriladi?',
    a: 'Oylik yoki yillik tarifni tanlaysiz. Yillik to‘lovda 2 oy bepul. Click, Payme va bank kartalari qabul qilinadi.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden py-20 sm:py-28">
      <GradientOrb color="primary" className="-left-20 bottom-0" size={340} />
      <div className="page-wrap flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Savol-javob"
          title={
            <>
              Tez-tez beriladigan <span className="text-gradient">savollar</span>
            </>
          }
          subtitle="Javobini topa olmadingizmi? Bizga yozing — yordam beramiz."
        />

        <Reveal className="w-full max-w-3xl">
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="glass overflow-hidden rounded-2xl border border-border px-5"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
