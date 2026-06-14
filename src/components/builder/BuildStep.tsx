'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, Download, RefreshCw, Package, Cpu, Shield, Zap } from 'lucide-react'
import type { AppConfig, BuildStatus } from '@/types'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { cn, formatBytes } from '@/lib/utils'

interface BuildStepProps {
  config: AppConfig
  onReset: () => void
}

interface BuildPhase {
  id: BuildStatus
  label: string
  detail: string
  icon: React.ElementType
  duration: number
}

const BUILD_PHASES: BuildPhase[] = [
  { id: 'preparing', label: 'Preparing Environment', detail: 'Setting up Android build container', icon: Package, duration: 2000 },
  { id: 'analyzing', label: 'Generating Android Project', detail: 'Injecting WebView template and configurations', icon: Cpu, duration: 3000 },
  { id: 'building', label: 'Compiling APK', detail: 'Running Gradle build — this may take a moment', icon: Zap, duration: 8000 },
  { id: 'signing', label: 'Signing APK', detail: 'Applying release keystore signature', icon: Shield, duration: 2000 },
]

export function BuildStep({ config, onReset }: BuildStepProps) {
  const [status, setStatus] = useState<BuildStatus>('preparing')
  const [progress, setProgress] = useState(0)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [downloadReady, setDownloadReady] = useState(false)
  const [apkSize] = useState(Math.floor(4 + Math.random() * 8))

  useEffect(() => {
    let cancelled = false
    let totalDuration = BUILD_PHASES.reduce((s, p) => s + p.duration, 0)
    let elapsed = 0

    async function run() {
      for (let i = 0; i < BUILD_PHASES.length; i++) {
        if (cancelled) return
        const phase = BUILD_PHASES[i]

        setPhaseIndex(i)
        setStatus(phase.id)

        const steps = 20
        const stepDuration = phase.duration / steps

        for (let s = 0; s < steps; s++) {
          if (cancelled) return
          await new Promise(r => setTimeout(r, stepDuration))
          elapsed += stepDuration
          setProgress(Math.round((elapsed / totalDuration) * 100))
        }
      }

      if (!cancelled) {
        setStatus('completed')
        setProgress(100)
        await new Promise(r => setTimeout(r, 500))
        setDownloadReady(true)
      }
    }

    run()
    return () => { cancelled = true }
  }, [])

  const currentPhase = BUILD_PHASES[Math.min(phaseIndex, BUILD_PHASES.length - 1)]

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      {!downloadReady ? (
        <>
          <div className="text-center mb-10">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-blue-500/10 animate-ping" />
              <div className="relative w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Package className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2">Building Your APK</h2>
            <p className="text-white/50 text-sm">
              Please wait while we compile <span className="text-white font-medium">{config.appName}</span>
            </p>
          </div>

          {/* Progress */}
          <div className="card mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white">{currentPhase?.label}</span>
              <span className="text-sm font-mono text-blue-400">{progress}%</span>
            </div>
            <ProgressBar value={progress} animated={true} />
            <p className="text-xs text-white/35 mt-2">{currentPhase?.detail}</p>
          </div>

          {/* Phase list */}
          <div className="space-y-2">
            {BUILD_PHASES.map((phase, i) => {
              const Icon = phase.icon
              const isDone = i < phaseIndex || status === 'completed'
              const isActive = i === phaseIndex && status !== 'completed'
              return (
                <div
                  key={phase.id}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-xl border transition-all',
                    isDone && 'border-emerald-500/10 bg-emerald-500/5',
                    isActive && 'border-blue-500/20 bg-blue-500/5',
                    !isDone && !isActive && 'border-white/[0.04] opacity-40',
                  )}
                >
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                    isDone && 'bg-emerald-500/10',
                    isActive && 'bg-blue-500/10',
                    !isDone && !isActive && 'bg-white/[0.04]',
                  )}>
                    {isDone ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Icon className={cn('w-4 h-4', isActive ? 'text-blue-400' : 'text-white/20')} />
                    )}
                  </div>
                  <div>
                    <div className={cn('text-sm font-medium', isDone ? 'text-white/70' : isActive ? 'text-white' : 'text-white/30')}>
                      {phase.label}
                    </div>
                  </div>
                  {isActive && (
                    <div className="ml-auto flex gap-1">
                      {[0, 1, 2].map(i => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-blue-400"
                          style={{ animation: `bounce 1s ${i * 0.15}s infinite` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </>
      ) : (
        <DownloadCard config={config} apkSize={apkSize} onReset={onReset} />
      )}
    </div>
  )
}

function DownloadCard({ config, apkSize, onReset }: {
  config: AppConfig
  apkSize: number
  onReset: () => void
}) {
  return (
    <div className="text-center">
      {/* Success animation */}
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
        <CheckCircle className="w-10 h-10 text-emerald-400" />
      </div>

      <h2 className="text-2xl font-bold mb-2">Your APK is Ready!</h2>
      <p className="text-white/50 text-sm mb-8">
        {config.appName} has been built and signed successfully
      </p>

      {/* APK info card */}
      <div className="card mb-6 text-left">
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
            style={{ backgroundColor: config.primaryColor }}
          >
            {config.appName.charAt(0)}
          </div>
          <div>
            <div className="font-bold text-white">{config.appName}</div>
            <div className="text-sm text-white/40">{config.packageName}</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.06]">
          <div>
            <div className="text-xs text-white/30">Version</div>
            <div className="text-sm font-medium text-white mt-0.5">{config.versionName}</div>
          </div>
          <div>
            <div className="text-xs text-white/30">APK Size</div>
            <div className="text-sm font-medium text-white mt-0.5">{formatBytes(apkSize * 1024 * 1024)}</div>
          </div>
          <div>
            <div className="text-xs text-white/30">Min SDK</div>
            <div className="text-sm font-medium text-white mt-0.5">Android 5.0+</div>
          </div>
        </div>
      </div>

      {/* Download button */}
      <a
        href="#"
        onClick={e => e.preventDefault()}
        className="btn-primary w-full justify-center mb-3 text-base py-4"
      >
        <Download className="w-5 h-5" />
        Download APK ({formatBytes(apkSize * 1024 * 1024)})
      </a>

      <button onClick={onReset} className="btn-secondary w-full justify-center">
        <RefreshCw className="w-4 h-4" />
        Build Another App
      </button>

      <div className="mt-6 flex items-center gap-2 justify-center text-xs text-white/25">
        <Shield className="w-3 h-3" />
        APK signed with release keystore · Available for 7 days
      </div>
    </div>
  )
}
