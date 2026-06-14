'use client'

import { useEffect, useState } from 'react'
import { Shield, Smartphone, Globe, CheckCircle, XCircle, Loader2, Image, AlertTriangle } from 'lucide-react'
import type { WebsiteAnalysis } from '@/types'
import { cn } from '@/lib/utils'

interface AnalysisStepProps {
  url: string
  onComplete: (analysis: WebsiteAnalysis) => void
}

const checks = [
  { key: 'availability', label: 'Checking website availability', icon: Globe },
  { key: 'ssl', label: 'Verifying SSL certificate', icon: Shield },
  { key: 'responsive', label: 'Testing mobile responsiveness', icon: Smartphone },
  { key: 'metadata', label: 'Extracting metadata', icon: Globe },
  { key: 'favicon', label: 'Detecting app icon', icon: Image },
]

type CheckStatus = 'pending' | 'running' | 'done' | 'warn' | 'fail'

export function AnalysisStep({ url, onComplete }: AnalysisStepProps) {
  const [statuses, setStatuses] = useState<Record<string, CheckStatus>>({})
  const [currentCheck, setCurrentCheck] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function runAnalysis() {
      const results: Record<string, CheckStatus> = {}

      for (let i = 0; i < checks.length; i++) {
        if (cancelled) return
        const check = checks[i]

        setCurrentCheck(i)
        setStatuses(prev => ({ ...prev, [check.key]: 'running' }))

        await new Promise(r => setTimeout(r, 700 + Math.random() * 600))

        if (!cancelled) {
          // Simulate realistic results
          const status: CheckStatus =
            check.key === 'ssl' ? 'done' :
            check.key === 'responsive' ? (Math.random() > 0.3 ? 'done' : 'warn') :
            'done'

          results[check.key] = status
          setStatuses(prev => ({ ...prev, [check.key]: status }))
        }
      }

      if (!cancelled) {
        const domain = new URL(url).hostname
        const mockAnalysis: WebsiteAnalysis = {
          url,
          title: domain.replace('www.', '').split('.')[0].charAt(0).toUpperCase() +
                 domain.replace('www.', '').split('.')[0].slice(1) + ' App',
          description: `The official mobile app for ${domain}`,
          favicon: undefined,
          isMobileResponsive: results.responsive === 'done',
          hasSSL: url.startsWith('https'),
          isAvailable: true,
          themeColor: '#3b82f6',
          loadTime: 1.2 + Math.random(),
        }
        await new Promise(r => setTimeout(r, 500))
        onComplete(mockAnalysis)
      }
    }

    runAnalysis()
    return () => { cancelled = true }
  }, [url, onComplete])

  const domain = (() => { try { return new URL(url).hostname } catch { return url } })()

  return (
    <div className="max-w-xl mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
          <Globe className="w-8 h-8 text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Analyzing Your Website</h2>
        <p className="text-white/50 text-sm">
          We're scanning <span className="text-white font-medium">{domain}</span> to optimize your app
        </p>
      </div>

      <div className="space-y-3">
        {checks.map((check, i) => {
          const Icon = check.icon
          const status = statuses[check.key] || 'pending'
          const isRunning = status === 'running'
          const isDone = status === 'done'
          const isWarn = status === 'warn'
          const isFail = status === 'fail'

          return (
            <div
              key={check.key}
              className={cn(
                'flex items-center gap-4 p-4 rounded-xl border transition-all duration-300',
                isRunning && 'glass border-blue-500/20 bg-blue-500/5',
                isDone && 'glass border-emerald-500/20 bg-emerald-500/5',
                isWarn && 'glass border-amber-500/20 bg-amber-500/5',
                isFail && 'glass border-red-500/20 bg-red-500/5',
                status === 'pending' && 'glass border-white/[0.06] opacity-50',
              )}
            >
              <div className={cn(
                'w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0',
                isRunning && 'bg-blue-500/10',
                isDone && 'bg-emerald-500/10',
                isWarn && 'bg-amber-500/10',
                isFail && 'bg-red-500/10',
                status === 'pending' && 'bg-white/[0.04]',
              )}>
                <Icon className={cn(
                  'w-4 h-4',
                  isRunning && 'text-blue-400',
                  isDone && 'text-emerald-400',
                  isWarn && 'text-amber-400',
                  isFail && 'text-red-400',
                  status === 'pending' && 'text-white/20',
                )} />
              </div>

              <span className={cn(
                'text-sm flex-1',
                isRunning && 'text-white',
                isDone && 'text-white/70',
                isWarn && 'text-amber-300',
                isFail && 'text-red-300',
                status === 'pending' && 'text-white/30',
              )}>
                {check.label}
                {isWarn && ' (limited mobile support)'}
              </span>

              <div className="flex-shrink-0">
                {isRunning && <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />}
                {isDone && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                {isWarn && <AlertTriangle className="w-4 h-4 text-amber-400" />}
                {isFail && <XCircle className="w-4 h-4 text-red-400" />}
              </div>
            </div>
          )
        })}
      </div>

      {/* URL display */}
      <div className="mt-8 p-4 glass rounded-xl border border-white/[0.06] flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
        <span className="text-xs text-white/40 font-mono truncate">{url}</span>
      </div>
    </div>
  )
}
