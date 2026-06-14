'use client'

import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'E-commerce Owner',
    avatar: 'SC',
    color: 'from-blue-500 to-cyan-500',
    rating: 5,
    text: 'I turned my Shopify store into an Android app in literally 4 minutes. My customers love having the app — conversions went up 34% in the first month.',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'News Portal Editor',
    avatar: 'MR',
    color: 'from-violet-500 to-purple-600',
    rating: 5,
    text: 'We\'ve tried other converters before but AppForge is in a different league. The push notification support is exactly what we needed for breaking news alerts.',
  },
  {
    name: 'Priya Patel',
    role: 'Freelance Developer',
    avatar: 'PP',
    color: 'from-emerald-500 to-teal-500',
    rating: 5,
    text: 'I use AppForge for all my clients who want quick app MVPs. The Business plan white-label feature means I can deliver branded APKs under my own agency name.',
  },
  {
    name: 'Tom Westbrook',
    role: 'Blogger & Creator',
    avatar: 'TW',
    color: 'from-amber-500 to-orange-500',
    rating: 5,
    text: 'My food blog now has an app! I had zero technical knowledge and got it done in one afternoon. The dashboard makes it easy to regenerate whenever I update my branding.',
  },
  {
    name: 'Aisha Kamara',
    role: 'SaaS Founder',
    avatar: 'AK',
    color: 'from-pink-500 to-rose-600',
    rating: 5,
    text: 'AppForge saved us 3 months of dev time. We shipped our Android app while our mobile team focused on iOS. The quality is surprisingly good for a WebView solution.',
  },
  {
    name: 'James Liu',
    role: 'Agency Owner',
    avatar: 'JL',
    color: 'from-indigo-500 to-blue-600',
    rating: 5,
    text: 'Running 40+ client apps through AppForge now. The bulk pricing and white-label support on Business plan makes it incredibly profitable for our agency.',
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-label mx-auto">
            <Star className="w-3.5 h-3.5" />
            Customer Stories
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            Loved by <span className="gradient-text-brand">thousands</span> of creators
          </h2>
          <p className="text-white/50 text-lg">
            Join 50,000+ businesses who've already launched their Android apps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="card hover:border-white/[0.14] transition-all duration-300 group"
            >
              {/* Quote icon */}
              <Quote className="w-6 h-6 text-white/10 mb-4 group-hover:text-blue-400/20 transition-colors" />

              {/* Text */}
              <p className="text-sm text-white/60 leading-relaxed mb-6">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
                <div className="ml-auto flex items-center gap-0.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
