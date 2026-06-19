import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '#/components/landing/Navbar'
import { Hero } from '#/components/landing/Hero'
import { Comparison } from '#/components/landing/Comparison'
import { HowItWorks } from '#/components/landing/HowItWorks'
import { Features } from '#/components/landing/Features'
import { DemoChat } from '#/components/landing/DemoChat'
import { Metrics } from '#/components/landing/Metrics'
import { Testimonials } from '#/components/landing/Testimonials'
import { Pricing } from '#/components/landing/Pricing'
import { Faq } from '#/components/landing/Faq'
import { Integrations } from '#/components/landing/Integrations'
import { FinalCta } from '#/components/landing/FinalCta'
import { Footer } from '#/components/landing/Footer'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Comparison />
        <HowItWorks />
        <Features />
        <DemoChat />
        <Metrics />
        <Testimonials />
        <Pricing />
        <Faq />
        <Integrations />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
