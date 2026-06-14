'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, X, Zap, Crown, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const plans = [
  {
    id: 'free',
    name: 'Free',
    icon: Zap,
    price: 0,
    yearlyPrice: 0,
    description: 'Perfect for trying out AppForge',
    color: 'from-slate-500 to-slate-600',
    features: [
      { label: '3 APK generations/month', included: true },
      { label: 'Basic customization', included: true },
      { label: 'AppForge watermark', included: true },
      { label: 'Standard build queue', included: true },
      { label: '24-hour download link', included: true },
      { label: 'Push notifications', included: false },
      { label: 'Custom splash screen', included: false },
      { label: 'Remove branding', included: false },
      { label: 'White label APK', included: false },
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    icon: Crown,
    price: 19,
    yearlyPrice: 15,
    description: 'For professionals and growing businesses',
    color: 'from-blue-500 to-violet-600',
    features: [
      { label: 'Unlimited APK generations', included: true },
      { label: 'Full customization suite', included: true },
      { label: 'No AppForge branding', included: true },
      { label: 'Priority build queue', included: true },
      { label: '7-day download link', included: true },
      { label: 'Push notifications (FCM)', included: true },
      { label: 'Custom splash screen', included: true },
      { label: 'Remove branding', included: true },
      { label: 'White label APK', included: false },
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    id: 'business',
    name: 'Business',
    icon: Building2,
    price: 79,
    yearlyPrice: 59,
    description: 'For agencies and large-scale operations',
    color: 'from-amber-500 to-orange-600',
    features: [
      { label: 'Unlimited APK generations', included: true },
      { label: 'Full customization suite', included: true },
      { label: 'No AppForge branding', included: true },
      { label: 'Dedicated build servers', included: true },
      { label: '30-day download link', included: true },
      { label: 'Push notifications (FCM)', included: true },
      { label: 'Custom splash screen', included: true },
      { label: 'Remove branding', included: true },
      { label: 'White label APK', included: true },
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export function PricingSection() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="py-32 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/[0.04] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label mx-auto">
            <Crown className="w-3.5 h-3.5" />
            Simple Pricing
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            Start free, scale as
            <br />
            <span className="gradient-text-brand">you grow</span>
          </h2>
          <p className="text-white/50 text-lg mb-8">
            No hidden fees. Cancel anytime.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 p-1 glass rounded-xl border border-white/[0.08]">
            <button
              onClick={() => setYearly(false)}
              className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all', !yearly ? 'bg-white/10 text-white' : 'text-white/50')}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2', yearly ? 'bg-white/10 text-white' : 'text-white/50')}
            >
              Yearly
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map(plan => {
            const Icon = plan.icon
            const price = yearly ? plan.yearlyPrice : plan.price
            return (
              <div
                key={plan.id}
                className={cn(
                  'relative rounded-2xl p-8 transition-all duration-300',
                  plan.highlighted
                    ? 'bg-gradient-to-b from-blue-500/10 to-violet-500/5 border border-blue-500/30 shadow-2xl shadow-blue-500/10 scale-105'
                    : 'glass hover:border-white/[0.14]'
                )}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-violet-600 rounded-full text-xs font-semibold text-white shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-8">
                  <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4', plan.color)}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-white/40">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-black text-white">
                      ${price}
                    </span>
                    {price > 0 && (
                      <span className="text-white/40 text-sm mb-1">/mo</span>
                    )}
                  </div>
                  {yearly && price > 0 && (
                    <div className="text-xs text-emerald-400 mt-1">
                      Save ${(plan.price - plan.yearlyPrice) * 12}/year
                    </div>
                  )}
                </div>

                {/* CTA */}
                <Link
                  href={plan.id === 'business' ? '/contact' : '/auth/register'}
                  className={cn(
                    'block text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 mb-8',
                    plan.highlighted
                      ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white hover:opacity-90 shadow-lg hover:shadow-blue-500/20'
                      : 'bg-white/[0.06] text-white hover:bg-white/[0.10] border border-white/[0.08]'
                  )}
                >
                  {plan.cta}
                </Link>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map(f => (
                    <li key={f.label} className="flex items-start gap-3">
                      {f.included ? (
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-4 h-4 text-white/20 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={cn('text-sm', f.included ? 'text-white/70' : 'text-white/25')}>
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Enterprise note */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm">
            Need custom volume pricing?{' '}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300 transition-colors">
              Contact our sales team →
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
