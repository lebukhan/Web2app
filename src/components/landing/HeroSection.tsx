'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Globe, Shield, Smartphone, Sparkles, CheckCircle } from 'lucide-react'
import { cn, isValidUrl } from '@/lib/utils'

const trustBadges = [
  { icon: Shield, label: 'SSL Secured' },
  { icon: CheckCircle, label: 'No Coding Required' },
  { icon: Smartphone, label: 'Native Android APK' },
]

const floatingApps = [
  { color: 'from-blue-500 to-cyan-500', name: 'News App', url: 'techblog.com', y: 0 },
  { color: 'from-violet-500 to-purple-600', name: 'Store App', url: 'myshop.com', y: 1 },
  { color: 'from-emerald-500 to-teal-500', name: 'Blog App', url: 'myblog.com', y: 2 },
]

export function HeroSection() {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const trimmed = url.trim()
    const withProtocol = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`

    if (!isValidUrl(withProtocol)) {
      setError('Please enter a valid website URL')
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    router.push(`/builder?url=${encodeURIComponent(withProtocol)}`)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-blue-600/[0.07] blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/[0.05] blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-cyan-600/[0.04] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-blue-400 font-medium mb-8 border border-blue-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered APK Generator
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
              <span className="gradient-text">Turn Any Website</span>
              <br />
              <span className="text-white/90">Into an Android</span>
              <br />
              <span className="gradient-text-brand">App Instantly</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-xl">
              Convert your website into a fully customizable Android application without writing a single line of code.
              Generate, sign, and download your APK in under 5 minutes.
            </p>

            {/* URL Input Form */}
            <form onSubmit={handleSubmit} className="mb-8">
              <div className={cn(
                'flex flex-col sm:flex-row gap-3 p-2 glass rounded-2xl border transition-all duration-300',
                error ? 'border-red-500/40' : 'border-white/[0.08] focus-within:border-blue-500/40'
              )}>
                <div className="flex-1 flex items-center gap-3 px-3">
                  <Globe className="w-5 h-5 text-white/30 flex-shrink-0" />
                  <input
                    type="text"
                    value={url}
                    onChange={e => { setUrl(e.target.value); setError('') }}
                    placeholder="https://yourwebsite.com"
                    className="flex-1 bg-transparent text-white placeholder-white/25 text-sm outline-none py-2"
                    autoComplete="url"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className={cn(
                    'btn-primary rounded-xl px-6 py-3 text-sm whitespace-nowrap',
                    loading && 'opacity-70 cursor-not-allowed'
                  )}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Generate App
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
              {error && (
                <p className="text-red-400 text-sm mt-2 flex items-center gap-1.5 px-2">
                  <span className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center text-xs">!</span>
                  {error}
                </p>
              )}
            </form>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/40">
                  <Icon className="w-4 h-4 text-blue-400/60" />
                  {label}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 pt-10 border-t border-white/[0.06]">
              {[
                { value: '50K+', label: 'Apps Generated' },
                { value: '2M+', label: 'Downloads' },
                { value: '4.9★', label: 'User Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold gradient-text-brand">{stat.value}</div>
                  <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Browser mockup → Phone mockup animation */}
              <div className="relative flex items-center justify-center">
                {/* Center phone */}
                <div className="relative z-10 animate-float">
                  <PhoneMockup />
                </div>

                {/* Floating app cards */}
                {floatingApps.map((app, i) => (
                  <div
                    key={app.name}
                    className={cn(
                      'absolute glass rounded-2xl p-4 border border-white/[0.08] w-44 shadow-2xl',
                      i === 0 && '-left-8 top-8 animate-float',
                      i === 1 && '-right-4 top-1/2 -translate-y-1/2 animate-float [animation-delay:2s]',
                      i === 2 && '-left-4 bottom-8 animate-float [animation-delay:4s]',
                    )}
                  >
                    <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br mb-3', app.color)} />
                    <div className="text-xs font-semibold text-white">{app.name}</div>
                    <div className="text-xs text-white/40 mt-0.5">{app.url}</div>
                    <div className="mt-2 flex items-center gap-1">
                      <div className="h-1.5 flex-1 bg-white/[0.06] rounded-full overflow-hidden">
                        <div className={cn('h-full rounded-full bg-gradient-to-r', app.color)} style={{ width: '100%' }} />
                      </div>
                      <span className="text-[10px] text-emerald-400">Done</span>
                    </div>
                  </div>
                ))}

                {/* Orbiting dots */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full bg-blue-400/40"
                      style={{
                        top: `${[15, 80, 40, 65][i]}%`,
                        left: `${[85, 10, 5, 90][i]}%`,
                        animation: `pulse ${2 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.5}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneMockup() {
  return (
    <div className="w-64 h-[500px] rounded-[3rem] border-[8px] border-white/10 bg-[#111118] shadow-2xl relative overflow-hidden">
      {/* Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-10" />

      {/* Status bar */}
      <div className="absolute top-8 left-4 right-4 flex justify-between text-[10px] text-white/50">
        <span>9:41</span>
        <span>●●●</span>
      </div>

      {/* App content */}
      <div className="absolute inset-0 pt-16 px-4">
        {/* Fake app header */}
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600" />
          <div>
            <div className="text-xs font-semibold text-white">My Website App</div>
            <div className="text-[10px] text-white/40">mywebsite.com</div>
          </div>
        </div>

        {/* Fake website content */}
        <div className="space-y-3">
          <div className="h-32 rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-white/[0.04] flex items-center justify-center">
            <Smartphone className="w-8 h-8 text-blue-400/50" />
          </div>
          {[70, 90, 60, 80].map((w, i) => (
            <div key={i} className="h-3 rounded-full bg-white/[0.06]" style={{ width: `${w}%` }} />
          ))}
          <div className="h-8 rounded-lg bg-blue-500/20 border border-blue-500/10 flex items-center justify-center">
            <div className="text-[10px] text-blue-400 font-medium">Visit Website</div>
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0d0d17] border-t border-white/[0.06] flex items-center justify-around px-6">
        {['⬜', '◯', '△'].map((icon, i) => (
          <div
            key={i}
            className={cn(
              'flex flex-col items-center gap-1',
              i === 0 ? 'text-blue-400' : 'text-white/30'
            )}
          >
            <span className="text-xs">{icon}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
