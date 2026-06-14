'use client'

import {
  Zap, Palette, Bell, Shield, Globe, Download,
  Smartphone, BarChart3, Lock, RefreshCw, Wifi, Camera
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Instant Conversion',
    description: 'Paste your URL and get a fully functional Android APK in under 5 minutes. No setup, no waiting.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Palette,
    title: 'Full Customization',
    description: 'Custom app icon, splash screen, colors, themes, and navigation — make it truly yours.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    icon: Bell,
    title: 'Push Notifications',
    description: 'Engage users with Firebase-powered push notifications built directly into your app.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Shield,
    title: 'APK Signing',
    description: 'Every APK is automatically signed with a secure keystore, ready for distribution.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Globe,
    title: 'Any Website Works',
    description: 'E-commerce, blogs, news, portfolios, SaaS — if it has a URL, we can convert it.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: Download,
    title: 'Instant Download',
    description: 'Download your signed APK immediately. Share it directly or upload to the Play Store.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
  {
    icon: Wifi,
    title: 'Offline Support',
    description: 'Built-in offline page to keep your users engaged even without an internet connection.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
  },
  {
    icon: RefreshCw,
    title: 'Pull to Refresh',
    description: 'Native pull-to-refresh gesture support for a smooth, app-like experience.',
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
  },
  {
    icon: Lock,
    title: 'White Label Ready',
    description: 'Remove all AppForge branding on Pro plans. Sell apps under your own brand.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="section-label mx-auto">
            <Smartphone className="w-3.5 h-3.5" />
            Powerful Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            Everything you need to
            <br />
            <span className="gradient-text-brand">build great apps</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Professional-grade tools that make converting websites to apps
            simple, fast, and production-ready.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group card hover:border-white/[0.14] transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Tech stack pills */}
        <div className="mt-20 text-center">
          <p className="text-sm text-white/30 mb-5">Built with modern technology</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Android WebView', 'Gradle Build', 'Firebase FCM', 'Docker Builder', 'APK Signing', 'S3 Storage'].map(tech => (
              <div key={tech} className="px-4 py-2 glass rounded-full text-xs text-white/50 border border-white/[0.06]">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
