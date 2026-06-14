'use client'

import { useCallback, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Globe, Sliders, Package, Download } from 'lucide-react'
import { AnalysisStep } from '@/components/builder/AnalysisStep'
import { CustomizeStep } from '@/components/builder/CustomizeStep'
import { BuildStep } from '@/components/builder/BuildStep'
import type { AppConfig, WebsiteAnalysis } from '@/types'
import { cn } from '@/lib/utils'

type Step = 'url' | 'analyzing' | 'customize' | 'building'

const STEPS = [
  { id: 'analyzing', label: 'Analyze', icon: Globe, step: 1 },
  { id: 'customize', label: 'Customize', icon: Sliders, step: 2 },
  { id: 'building', label: 'Build', icon: Package, step: 3 },
  { id: 'done', label: 'Download', icon: Download, step: 4 },
] as const

function BuilderContent() {
  const searchParams = useSearchParams()
  const initialUrl = searchParams.get('url') || ''

  const [step, setStep] = useState<Step>(initialUrl ? 'analyzing' : 'url')
  const [url, setUrl] = useState(initialUrl)
  const [analysis, setAnalysis] = useState<WebsiteAnalysis | null>(null)
  const [config, setConfig] = useState<AppConfig | null>(null)

  const handleAnalysisComplete = useCallback((result: WebsiteAnalysis) => {
    setAnalysis(result)
    setStep('customize')
  }, [])

  const handleCustomizeComplete = useCallback((cfg: AppConfig) => {
    setConfig(cfg)
    setStep('building')
  }, [])

  const handleReset = useCallback(() => {
    setStep('url')
    setUrl('')
    setAnalysis(null)
    setConfig(null)
  }, [])

  const currentStepNum =
    step === 'analyzing' ? 1 :
    step === 'customize' ? 2 :
    step === 'building' ? 3 : 4

  return (
    <div className="min-h-screen pt-20">
      {/* Top progress bar */}
      <div className="border-b border-white/[0.06] bg-[#0d0d17]/80 backdrop-blur-xl sticky top-16 z-40">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {STEPS.map((s, i) => {
              const Icon = s.icon
              const done = currentStepNum > s.step
              const active = currentStepNum === s.step

              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      'w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300',
                      done && 'bg-emerald-500/10 border border-emerald-500/30',
                      active && 'bg-blue-500/10 border border-blue-500/30',
                      !done && !active && 'bg-white/[0.04] border border-white/[0.08]'
                    )}>
                      <Icon className={cn(
                        'w-4 h-4',
                        done && 'text-emerald-400',
                        active && 'text-blue-400',
                        !done && !active && 'text-white/25'
                      )} />
                    </div>
                    <span className={cn(
                      'text-xs mt-1.5 hidden sm:block font-medium',
                      done && 'text-emerald-400',
                      active && 'text-white',
                      !done && !active && 'text-white/25'
                    )}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={cn(
                      'flex-1 h-px mx-3 transition-colors duration-500',
                      done ? 'bg-emerald-500/30' : 'bg-white/[0.06]'
                    )} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="relative">
        {(step === 'url' || step === 'analyzing') && url && (
          <AnalysisStep url={url} onComplete={handleAnalysisComplete} />
        )}
        {step === 'url' && !url && (
          <URLInputStep onSubmit={u => { setUrl(u); setStep('analyzing') }} />
        )}
        {step === 'customize' && analysis && (
          <CustomizeStep analysis={analysis} onSubmit={handleCustomizeComplete} />
        )}
        {step === 'building' && config && (
          <BuildStep config={config} onReset={handleReset} />
        )}
      </div>
    </div>
  )
}

function URLInputStep({ onSubmit }: { onSubmit: (url: string) => void }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    const withProtocol = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`
    try {
      new URL(withProtocol)
      onSubmit(withProtocol)
    } catch {
      setError('Please enter a valid URL')
    }
  }

  return (
    <div className="max-w-xl mx-auto py-24 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
        <Globe className="w-8 h-8 text-blue-400" />
      </div>
      <h1 className="text-3xl font-bold mb-3">Enter Your Website URL</h1>
      <p className="text-white/50 mb-10">We'll analyze it and set up your app configuration</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          autoFocus
          type="text"
          value={value}
          onChange={e => { setValue(e.target.value); setError('') }}
          placeholder="https://yourwebsite.com"
          className="input-field text-center text-lg py-4"
        />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
          Analyze Website
        </button>
      </form>
    </div>
  )
}

export default function BuilderPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    }>
      <BuilderContent />
    </Suspense>
  )
}
