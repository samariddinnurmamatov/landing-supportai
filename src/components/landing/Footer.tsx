import { Send, Instagram, Mail } from 'lucide-react'
import { Logo } from './Logo'

const LINK_COLUMNS = [
  {
    title: 'Mahsulot',
    links: [
      { label: 'Imkoniyatlar', href: '#features' },
      { label: 'Qanday ishlaydi', href: '#how' },
      { label: 'Demo', href: '#demo' },
      { label: 'Narxlar', href: '#pricing' },
    ],
  },
  {
    title: 'Kompaniya',
    links: [
      { label: 'Biz haqimizda', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Karyera', href: '#' },
      { label: 'Aloqa', href: '#cta' },
    ],
  },
  {
    title: 'Resurslar',
    links: [
      { label: 'Savol-javob', href: '#faq' },
      { label: 'Qo‘llanma', href: '#' },
      { label: 'Integratsiyalar', href: '#integrations' },
      { label: 'Maxfiylik', href: '#' },
    ],
  },
]

const SOCIALS = [
  { label: 'Telegram', href: '#', icon: Send },
  { label: 'Instagram', href: '#', icon: Instagram },
  { label: 'Email', href: '#', icon: Mail },
]

export function Footer() {
  return (
    <footer className="site-footer relative border-t border-border bg-surface/40">
      <div className="page-wrap py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Instagram va Telegram uchun AI sotuvchi. Mijozlaringizga 24/7 javob
              beradi, buyurtmalarni qabul qiladi va sotuvni oshiradi.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {LINK_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Support AI. Barcha huquqlar himoyalangan.</p>
          <p className="flex items-center gap-1.5">
            O‘zbekistonda mehr bilan yaratilgan <span aria-hidden>🇺🇿</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
