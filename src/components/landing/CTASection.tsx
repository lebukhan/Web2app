'use client'

import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-violet-600/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-blue-500/[0.06] blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Glow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-blue-400 font-medium mb-8 border border-blue-500/20">
          <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          No credit card required
        </div>

        <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6">
          <span className="gradient-text">Your website deserves</span>
          <br />
          <span className="text-white">to be an app.</span>
        </h2>

        <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
          Join 50,000+ businesses that have already converted their websites into Android apps.
          Start free — no credit card, no commitment.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/builder" className="btn-primary text-base px-8 py-4">
            <Zap className="w-5 h-5" />
            Create Your App Now
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/pricing" className="btn-secondary text-base px-8 py-4">
            View Pricing
          </Link>
        </div>

        <p className="mt-8 text-sm text-white/30">
          Free plan includes 3 APK generations/month · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  )
}
