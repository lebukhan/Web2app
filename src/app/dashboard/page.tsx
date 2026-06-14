'use client'

import Link from 'next/link'
import {
  Plus, Download, RefreshCw, Edit3, Trash2, MoreHorizontal,
  Smartphone, TrendingUp, Clock, BarChart3, Globe, CheckCircle,
  AlertCircle, Loader2, Zap, Crown, Filter, Search
} from 'lucide-react'
import { useState } from 'react'
import { formatDate, formatBytes } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import type { AppBuild, BuildStatus } from '@/types'

const MOCK_APPS: AppBuild[] = [
  {
    id: '1', userId: 'u1',
    appName: 'TechBlog App',
    packageName: 'com.techblog.app',
    websiteUrl: 'https://techblog.com',
    status: 'completed', progress: 100,
    apkUrl: '#', apkSize: 6.2 * 1024 * 1024,
    iconUrl: undefined, version: '1.2.0',
    createdAt: new Date('2024-01-15'), updatedAt: new Date('2024-01-15'),
    config: {} as any,
  },
  {
    id: '2', userId: 'u1',
    appName: 'My Shop',
    packageName: 'com.myshop.app',
    websiteUrl: 'https://myshop.store',
    status: 'completed', progress: 100,
    apkUrl: '#', apkSize: 8.1 * 1024 * 1024,
    iconUrl: undefined, version: '2.0.1',
    createdAt: new Date('2024-01-10'), updatedAt: new Date('2024-01-10'),
    config: {} as any,
  },
  {
    id: '3', userId: 'u1',
    appName: 'News Daily',
    packageName: 'com.newsdaily.app',
    websiteUrl: 'https://newsdaily.net',
    status: 'building', progress: 65,
    iconUrl: undefined, version: '1.0.0',
    createdAt: new Date(), updatedAt: new Date(),
    config: {} as any,
  },
  {
    id: '4', userId: 'u1',
    appName: 'Portfolio App',
    packageName: 'com.portfolio.me',
    websiteUrl: 'https://janesmith.dev',
    status: 'failed', progress: 40,
    iconUrl: undefined, version: '1.0.0',
    createdAt: new Date('2024-01-08'), updatedAt: new Date('2024-01-08'),
    config: {} as any,
  },
]

const STATS = [
  { label: 'Total Apps', value: '4', icon: Smartphone, color: 'text-blue-400', bg: 'bg-blue-500/10', trend: '+2 this month' },
  { label: 'Total Downloads', value: '2,341', icon: Download, color: 'text-emerald-400', bg: 'bg-emerald-500/10', trend: '+18% ↑' },
  { label: 'Builds Today', value: '1', icon: Clock, color: 'text-violet-400', bg: 'bg-violet-500/10', trend: '1 in queue' },
  { label: 'Storage Used', value: '24 MB', icon: BarChart3, color: 'text-amber-400', bg: 'bg-amber-500/10', trend: 'of 100 MB free' },
]

function StatusBadge({ status }: { status: BuildStatus }) {
  if (status === 'completed') return <Badge variant="success"><CheckCircle className="w-3 h-3" />Completed</Badge>
  if (status === 'failed') return <Badge variant="error"><AlertCircle className="w-3 h-3" />Failed</Badge>
  if (status === 'building' || status === 'preparing' || status === 'signing' || status === 'analyzing')
    return <Badge variant="info"><Loader2 className="w-3 h-3 animate-spin" />Building</Badge>
  return <Badge>{status}</Badge>
}

function AppCard({ app }: { app: AppBuild }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const initials = app.appName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const colors = ['from-blue-500 to-cyan-500', 'from-violet-500 to-purple-600', 'from-emerald-500 to-teal-500', 'from-amber-500 to-orange-500']
  const color = colors[parseInt(app.id) % colors.length]

  return (
    <div className="card hover:border-white/[0.14] transition-all duration-300 group">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={cn('w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg', color)}>
          {initials}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-white">{app.appName}</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Globe className="w-3 h-3 text-white/30" />
                <span className="text-xs text-white/40 truncate">{new URL(app.websiteUrl).hostname}</span>
              </div>
            </div>
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-8 w-40 glass rounded-xl border border-white/[0.08] shadow-xl z-10">
                  {[
                    { icon: Edit3, label: 'Edit' },
                    { icon: RefreshCw, label: 'Regenerate' },
                    { icon: Trash2, label: 'Delete', danger: true },
                  ].map(item => (
                    <button
                      key={item.label}
                      className={cn(
                        'w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors first:rounded-t-xl last:rounded-b-xl',
                        item.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                      )}
                      onClick={() => setMenuOpen(false)}
                    >
                      <item.icon className="w-3.5 h-3.5" />
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3">
            <StatusBadge status={app.status} />
            <span className="text-xs text-white/30">v{app.version}</span>
            <span className="text-xs text-white/30">{formatDate(app.createdAt)}</span>
            {app.apkSize && (
              <span className="text-xs text-white/30">{formatBytes(app.apkSize)}</span>
            )}
          </div>

          {/* Progress for building apps */}
          {(app.status === 'building' || app.status === 'preparing') && (
            <div className="mt-3">
              <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all"
                  style={{ width: `${app.progress}%` }}
                />
              </div>
              <span className="text-xs text-white/30 mt-1 block">{app.progress}% complete</span>
            </div>
          )}

          {/* Actions */}
          {app.status === 'completed' && (
            <div className="flex gap-2 mt-4">
              <a href={app.apkUrl} className="btn-primary text-xs py-2 px-4">
                <Download className="w-3.5 h-3.5" />
                Download APK
              </a>
              <button className="btn-secondary text-xs py-2 px-3">
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
              <button className="btn-secondary text-xs py-2 px-3">
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
          {app.status === 'failed' && (
            <div className="flex gap-2 mt-4">
              <button className="btn-secondary text-xs py-2 px-4">
                <RefreshCw className="w-3.5 h-3.5" />
                Retry Build
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<BuildStatus | 'all'>('all')

  const filtered = MOCK_APPS.filter(app => {
    const matchSearch = app.appName.toLowerCase().includes(search.toLowerCase()) ||
                       app.websiteUrl.includes(search)
    const matchFilter = filter === 'all' || app.status === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="text-white/50 mt-1">Manage your Android apps</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Plan badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-lg border border-amber-500/20 text-amber-400 text-xs font-medium">
              <Crown className="w-3 h-3" />
              Free Plan
            </div>
            <Link href="/builder" className="btn-primary text-sm">
              <Plus className="w-4 h-4" />
              New App
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(stat => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.bg)}>
                    <Icon className={cn('w-5 h-5', stat.color)} />
                  </div>
                  <TrendingUp className="w-4 h-4 text-white/20" />
                </div>
                <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                <div className="text-xs text-white/40">{stat.label}</div>
                <div className="text-xs text-white/25 mt-1">{stat.trend}</div>
              </div>
            )
          })}
        </div>

        {/* Usage limit */}
        <div className="card mb-8 border-amber-500/10 bg-amber-500/5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-400" />
              <div>
                <div className="text-sm font-medium text-white">Free plan: 1 of 3 builds used this month</div>
                <div className="text-xs text-white/40">Upgrade to Pro for unlimited builds</div>
              </div>
            </div>
            <Link href="/pricing" className="btn-primary text-xs py-2 px-4 whitespace-nowrap">
              Upgrade to Pro
            </Link>
          </div>
          <div className="mt-3 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
          </div>
        </div>

        {/* Apps list */}
        <div>
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search apps..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'completed', 'building', 'failed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'px-3 py-2 rounded-lg text-xs font-medium border transition-all capitalize',
                    filter === f
                      ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                      : 'glass border-white/[0.06] text-white/50 hover:text-white'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <Smartphone className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <p className="text-white/40">No apps found</p>
              <Link href="/builder" className="btn-primary text-sm mt-4 inline-flex">
                <Plus className="w-4 h-4" /> Create your first app
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filtered.map(app => <AppCard key={app.id} app={app} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
