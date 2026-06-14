'use client'

import { Globe, Sliders, Package, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    icon: Globe,
    title: 'Enter Your URL',
    description: 'Paste your website URL. We automatically analyze your site — checking SSL, mobile responsiveness, metadata, and favicon.',
    color: 'from-blue-500 to-cyan-500',
    details: ['SSL certificate check', 'Mobile responsiveness scan', 'Metadata extraction', 'Favicon detection'],
  },
  {
    number: '02',
    icon: Sliders,
    title: 'Customize Your App',
    description: 'Set your app name, upload a custom icon, choose colors, configure navigation, and enable premium features.',
    color: 'from-violet-500 to-purple-600',
    details: ['App name & package ID', 'Custom icon & splash', 'Color theme & mode', 'Feature toggles'],
  },
  {
    number: '03',
    icon: Package,
    title: 'Build & Sign',
    description: 'Our cloud builder compiles your Android project, injects your configuration, builds the APK, and signs it automatically.',
    color: 'from-emerald-500 to-teal-500',
    details: ['Android project generation', 'Asset injection', 'Gradle compilation', 'Automatic APK signing'],
  },
  {
    number: '04',
    icon: Download,
    title: 'Download & Launch',
    description: 'Download your signed APK instantly. Install directly or upload to Google Play Store.',
    color: 'from-amber-500 to-orange-500',
    details: ['Instant download link', 'Play Store ready', '7-day file retention', 'Rebuild anytime'],
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-32 relative">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="section-label mx-auto">
            <Package className="w-3.5 h-3.5" />
            Simple Process
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5">
            From URL to APK in
            <br />
            <span className="gradient-text-brand">4 simple steps</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No technical knowledge required. No Android Studio. No command line. Just a URL.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-[12.5%] right-[12.5%] h-px hidden lg:block">
            <div className="h-full bg-gradient-to-r from-blue-500/30 via-violet-500/30 to-amber-500/30" />
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative">
                <div className="card hover:border-white/[0.14] transition-all duration-300 h-full">
                  {/* Step number */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={cn(
                      'w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg',
                      step.color
                    )}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-4xl font-black text-white/[0.05] font-mono">{step.number}</span>
                  </div>

                  <h3 className="font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-sm text-white/45 leading-relaxed mb-5">{step.description}</p>

                  {/* Detail list */}
                  <ul className="space-y-2">
                    {step.details.map(detail => (
                      <li key={detail} className="flex items-center gap-2 text-xs text-white/40">
                        <div className={cn('w-1.5 h-1.5 rounded-full bg-gradient-to-r flex-shrink-0', step.color)} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Arrow between steps */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-16 -right-3 w-6 h-6 z-10 items-center justify-center">
                    <div className="text-white/20">›</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Time estimate */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 glass rounded-2xl border border-white/[0.08]">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-white/60">
              Average build time: <span className="text-white font-semibold">3 minutes 24 seconds</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
