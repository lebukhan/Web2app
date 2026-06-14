'use client'

import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  max?: number
  className?: string
  showLabel?: boolean
  color?: 'blue' | 'green' | 'amber'
  animated?: boolean
}

export function ProgressBar({
  value,
  max = 100,
  className,
  showLabel = false,
  color = 'blue',
  animated = false,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  const colors = {
    blue: 'from-blue-500 to-violet-500',
    green: 'from-emerald-500 to-teal-500',
    amber: 'from-amber-500 to-orange-500',
  }

  return (
    <div className={cn('relative', className)}>
      {showLabel && (
        <div className="flex justify-between text-sm text-white/60 mb-2">
          <span>Progress</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full bg-gradient-to-r transition-all duration-500',
            colors[color],
            animated && 'animate-pulse-slow'
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
