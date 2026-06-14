'use client'

import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'Does my website need to be mobile-friendly?',
    a: 'Your website should ideally be mobile-responsive for the best user experience, but it\'s not required. Our system will render your site in a WebView with mobile viewport settings. We\'ll show you a mobile preview during the customization step.',
  },
  {
    q: 'Can I upload my APK to the Google Play Store?',
    a: 'Yes! Every APK we generate is signed with a keystore and is Play Store-ready. However, you\'ll still need a Google Developer Account ($25 one-time fee) and must comply with Google Play\'s policies. We recommend upgrading to Pro to remove AppForge branding before submitting.',
  },
  {
    q: 'What is a WebView app?',
    a: 'A WebView app is a native Android application that displays your website content inside a full-screen browser component. It supports all modern web features — JavaScript, CSS animations, forms, payments — while feeling like a native app with custom icons, splash screens, and system integration.',
  },
  {
    q: 'How long does it take to generate an APK?',
    a: 'The average build time is 3-4 minutes. Priority queue users (Pro/Business) typically see builds complete in under 2 minutes. During high-traffic periods, free-tier users may experience slightly longer wait times.',
  },
  {
    q: 'Can I update my app after generating the APK?',
    a: 'Yes — if your website content changes, the app automatically shows the updated content since it loads from your live URL. If you want to change the app name, icon, or settings, simply use the "Regenerate" button in your dashboard.',
  },
  {
    q: 'Is my website data secure?',
    a: 'Absolutely. We only access your public website URL for analysis. We never store your website content — the APK builder fetches it at build time. All APK files are stored encrypted and automatically deleted after 7 days (or 30 days on Business plan).',
  },
  {
    q: 'Do I need coding knowledge?',
    a: 'Zero coding knowledge required. AppForge handles everything: Android project generation, WebView configuration, asset injection, Gradle compilation, and APK signing. You just fill in a form.',
  },
  {
    q: 'What Android versions are supported?',
    a: 'Generated APKs support Android 5.0 (API level 21) and above, covering 99%+ of active Android devices globally. The minimum SDK is set to ensure maximum compatibility.',
  },
]

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-32 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label mx-auto">
            <HelpCircle className="w-3.5 h-3.5" />
            FAQ
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            Common <span className="gradient-text-brand">questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={cn(
                'glass rounded-xl border transition-all duration-300',
                open === i ? 'border-blue-500/20' : 'border-white/[0.06] hover:border-white/[0.10]'
              )}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-medium text-white/90 pr-4">{faq.q}</span>
                <ChevronDown
                  className={cn('w-5 h-5 text-white/40 flex-shrink-0 transition-transform duration-200', open === i && 'rotate-180 text-blue-400')}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <div className="h-px bg-white/[0.04] mb-4" />
                  <p className="text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
