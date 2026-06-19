import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { cn } from '#/lib/utils'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '#/components/ui/sheet'
import { Button } from '#/components/ui/button'
import { CtaButton } from './primitives'
import { Logo } from './Logo'

const NAV_LINKS = [
  { label: 'Imkoniyatlar', href: '#features' },
  { label: 'Qanday ishlaydi', href: '#how' },
  { label: 'Demo', href: '#demo' },
  { label: 'Narxlar', href: '#pricing' },
  { label: 'Savollar', href: '#faq' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="page-wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label="Support AI — bosh sahifa">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            asChild
            variant="ghost"
            className="text-muted-foreground hover:text-foreground"
          >
            <a href="#pricing">Kirish</a>
          </Button>
          <CtaButton asChild>
            <a href="#cta">Bepul boshlash</a>
          </CtaButton>
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border-border bg-surface/60"
                aria-label="Menyuni ochish"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[78%] border-border bg-surface/95 backdrop-blur-xl"
            >
              <SheetTitle className="sr-only">Menyu</SheetTitle>
              <div className="px-4 pt-2">
                <Logo />
              </div>
              <ul className="mt-6 flex flex-col gap-1 px-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        className="block rounded-lg px-3 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 px-4">
                <SheetClose asChild>
                  <CtaButton asChild size="lg" className="w-full">
                    <a href="#cta">Bepul boshlash</a>
                  </CtaButton>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
