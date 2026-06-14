import { PricingSection } from '@/components/landing/PricingSection'
import { FAQSection } from '@/components/landing/FAQSection'
import { Footer } from '@/components/landing/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing — AppForge',
  description: 'Simple, transparent pricing. Start free and scale as you grow.',
}

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full text-xs font-semibold text-blue-400 uppercase tracking-widest mb-6 border border-blue-500/20">
          Simple Pricing
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">
          Plans for every{' '}
          <span className="bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent">
            stage of growth
          </span>
        </h1>
        <p className="text-lg text-white/50">
          Start with our free plan and upgrade when you need more power.
          No contracts, no hidden fees.
        </p>
      </div>

      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
  )
}
