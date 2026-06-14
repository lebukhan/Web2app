'use client'

import { useState } from 'react'
import {
  Users, Package, Download, DollarSign, TrendingUp, TrendingDown,
  Activity, Server, Database, Shield, AlertTriangle, CheckCircle,
  MoreHorizontal, Search, Filter, RefreshCw, Trash2, Ban,
  BarChart3, Globe, Clock, Zap, Crown, Building2
} from 'lucide-react'
import { cn, formatDate, formatBytes } from '@/lib/utils'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'

const STATS = [
  { label: 'Total Users', value: '12,847', change: '+234', up: true, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'APKs Generated', value: '89,231', change: '+1,204', up: true, icon: Package, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { label: 'Downloads', value: '2.1M', change: '+18K', up: true, icon: Download, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'MRR', value: '$18,420', change: '+$1,240', up: true, icon: DollarSign, color: 'text-amber-400', bg: 'bg-amber-500/10' },
]

const RECENT_BUILDS = [
  { id: 'b1', user: 'jane@example.com', appName: 'TechBlog App', url: 'techblog.com', status: 'completed', size: 6.2, duration: '3m 24s', plan: 'pro' },
  { id: 'b2', user: 'john@shop.com', appName: 'My Shop', url: 'myshop.store', status: 'building', size: 0, duration: '-', plan: 'free' },
  { id: 'b3', user: 'alice@news.net', appName: 'News Daily', url: 'newsdaily.net', status: 'completed', size: 7.8, duration: '2m 58s', plan: 'business' },
  { id: 'b4', user: 'bob@portfolio.dev', appName: 'Portfolio App', url: 'portfolio.dev', status: 'failed', size: 0, duration: '1m 12s', plan: 'free' },
  { id: 'b5', user: 'carol@store.com', appName: 'Fashion Store', url: 'fashion.com', status: 'completed', size: 9.1, duration: '4m 01s', plan: 'pro' },
]

const USERS = [
  { id: 'u1', name: 'Jane Smith', email: 'jane@example.com', plan: 'pro', apps: 12, joined: new Date('2023-12-01'), status: 'active' },
  { id: 'u2', name: 'John Doe', email: 'john@shop.com', plan: 'free', apps: 3, joined: new Date('2024-01-05'), status: 'active' },
  { id: 'u3', name: 'Alice News', email: 'alice@news.net', plan: 'business', apps: 47, joined: new Date('2023-10-15'), status: 'active' },
  { id: 'u4', name: 'Bob Dev', email: 'bob@dev.com', plan: 'free', apps: 1, joined: new Date('2024-01-10'), status: 'suspended' },
  { id: 'u5', name: 'Carol Fashion', email: 'carol@fashion.com', plan: 'pro', apps: 8, joined: new Date('2023-11-20'), status: 'active' },
]

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'builds', label: 'Build Queue', icon: Package },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'storage', label: 'Storage', icon: Database },
  { id: 'security', label: 'Security', icon: Shield },
]

type AdminTab = 'overview' | 'builds' | 'users' | 'storage' | 'security'

function PlanBadge({ plan }: { plan: string }) {
  if (plan === 'pro') return <Badge variant="info"><Crown className="w-3 h-3" />Pro</Badge>
  if (plan === 'business') return <Badge variant="premium"><Building2 className="w-3 h-3" />Business</Badge>
  return <Badge><Zap className="w-3 h-3" />Free</Badge>
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const [search, setSearch] = useState('')

  return (
    <div className="min-h-screen pt-16 flex">
      {/* Sidebar */}
      <div className="w-56 border-r border-white/[0.06] bg-[#0d0d17] fixed left-0 top-16 bottom-0 flex flex-col p-4">
        <div className="mb-6">
          <div className="px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-lg">
            <div className="text-xs font-bold text-red-400">ADMIN PANEL</div>
            <div className="text-[10px] text-red-300/60 mt-0.5">Restricted access</div>
          </div>
        </div>

        <nav className="space-y-1 flex-1">
          {SIDEBAR_ITEMS.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all',
                  activeTab === item.id
                    ? 'bg-white/[0.08] text-white font-medium'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.04]'
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* System status */}
        <div className="p-3 glass rounded-xl border border-white/[0.06] mt-4">
          <div className="text-xs text-white/30 mb-2 font-medium">System Status</div>
          {[
            { label: 'API', ok: true },
            { label: 'Builder', ok: true },
            { label: 'Storage', ok: true },
            { label: 'Queue', ok: false },
          ].map(s => (
            <div key={s.label} className="flex items-center justify-between py-1">
              <span className="text-xs text-white/50">{s.label}</span>
              <div className={cn('w-1.5 h-1.5 rounded-full', s.ok ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse')} />
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="ml-56 flex-1 p-8">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'builds' && <BuildsTab />}
        {activeTab === 'users' && <UsersTab search={search} setSearch={setSearch} />}
        {activeTab === 'storage' && <StorageTab />}
        {activeTab === 'security' && <SecurityTab />}
      </div>
    </div>
  )
}

function OverviewTab() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Admin Overview</h1>
        <p className="text-white/50 text-sm mt-1">Platform-wide analytics and monitoring</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map(stat => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.bg)}>
                  <Icon className={cn('w-5 h-5', stat.color)} />
                </div>
                <div className={cn('flex items-center gap-1 text-xs font-medium', stat.up ? 'text-emerald-400' : 'text-red-400')}>
                  {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-white/40 mt-0.5">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Build activity chart (placeholder) */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold">Build Activity (Last 7 Days)</h2>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400">
              <Activity className="w-3.5 h-3.5" />
              Live
            </div>
          </div>
          {/* Chart bars */}
          <div className="flex items-end gap-2 h-32">
            {[45, 72, 38, 91, 67, 84, 56].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-blue-500/40 to-blue-500/80"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-white/30">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="font-semibold mb-5">Plan Distribution</h2>
          <div className="space-y-4">
            {[
              { plan: 'Free', pct: 68, color: 'from-slate-500 to-slate-400', count: '8,736' },
              { plan: 'Pro', pct: 24, color: 'from-blue-500 to-violet-500', count: '3,083' },
              { plan: 'Business', pct: 8, color: 'from-amber-500 to-orange-500', count: '1,028' },
            ].map(p => (
              <div key={p.plan}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-white/70">{p.plan}</span>
                  <span className="text-white/40">{p.count} users</span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full bg-gradient-to-r', p.color)} style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent builds */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold">Recent Builds</h2>
          <span className="text-xs text-white/30">Last 24 hours</span>
        </div>
        <BuildTable builds={RECENT_BUILDS} />
      </div>
    </div>
  )
}

function BuildsTab() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Build Queue</h1>
          <p className="text-white/50 text-sm mt-1">Monitor all APK generation tasks</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg">
            <AlertTriangle className="w-3.5 h-3.5" />
            1 build degraded
          </div>
          <button className="btn-secondary text-xs py-2">
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* Queue stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'In Queue', value: '3', color: 'text-blue-400' },
          { label: 'Building', value: '2', color: 'text-violet-400' },
          { label: 'Completed Today', value: '847', color: 'text-emerald-400' },
          { label: 'Failed Today', value: '12', color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className={cn('text-3xl font-bold mb-1', s.color)}>{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <BuildTable builds={RECENT_BUILDS} showActions />
      </div>
    </div>
  )
}

function BuildTable({ builds, showActions }: { builds: typeof RECENT_BUILDS; showActions?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-xs text-white/30 border-b border-white/[0.04]">
            <th className="pb-3 text-left font-medium">App</th>
            <th className="pb-3 text-left font-medium">User</th>
            <th className="pb-3 text-left font-medium">Status</th>
            <th className="pb-3 text-left font-medium">Size</th>
            <th className="pb-3 text-left font-medium">Duration</th>
            <th className="pb-3 text-left font-medium">Plan</th>
            {showActions && <th className="pb-3 text-left font-medium">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.04]">
          {builds.map(b => (
            <tr key={b.id} className="text-sm">
              <td className="py-3 pr-4">
                <div className="font-medium text-white">{b.appName}</div>
                <div className="text-xs text-white/30 flex items-center gap-1">
                  <Globe className="w-3 h-3" />{b.url}
                </div>
              </td>
              <td className="py-3 pr-4 text-white/60 text-xs">{b.user}</td>
              <td className="py-3 pr-4">
                {b.status === 'completed' && <Badge variant="success"><CheckCircle className="w-3 h-3" />Done</Badge>}
                {b.status === 'building' && <Badge variant="info"><Activity className="w-3 h-3 animate-pulse" />Building</Badge>}
                {b.status === 'failed' && <Badge variant="error"><AlertTriangle className="w-3 h-3" />Failed</Badge>}
              </td>
              <td className="py-3 pr-4 text-white/50 text-xs">
                {b.size > 0 ? `${b.size} MB` : '—'}
              </td>
              <td className="py-3 pr-4 text-white/50 text-xs">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />{b.duration}
                </div>
              </td>
              <td className="py-3 pr-4"><PlanBadge plan={b.plan} /></td>
              {showActions && (
                <td className="py-3">
                  <button className="p-1.5 rounded text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function UsersTab({ search, setSearch }: { search: string; setSearch: (s: string) => void }) {
  const filtered = USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.includes(search)
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-white/50 text-sm mt-1">Manage user accounts and subscriptions</p>
        </div>
      </div>

      <div className="flex gap-3 mb-5">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search users..."
            className="input-field pl-10"
          />
        </div>
        <button className="btn-secondary text-sm">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-white/30 border-b border-white/[0.04]">
                <th className="pb-3 text-left font-medium">User</th>
                <th className="pb-3 text-left font-medium">Plan</th>
                <th className="pb-3 text-left font-medium">Apps</th>
                <th className="pb-3 text-left font-medium">Joined</th>
                <th className="pb-3 text-left font-medium">Status</th>
                <th className="pb-3 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.map(user => (
                <tr key={user.id}>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{user.name}</div>
                        <div className="text-xs text-white/40">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4"><PlanBadge plan={user.plan} /></td>
                  <td className="py-3 pr-4 text-sm text-white/60">{user.apps}</td>
                  <td className="py-3 pr-4 text-xs text-white/40">{formatDate(user.joined)}</td>
                  <td className="py-3 pr-4">
                    {user.status === 'active'
                      ? <Badge variant="success">Active</Badge>
                      : <Badge variant="error">Suspended</Badge>
                    }
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded text-white/30 hover:text-white hover:bg-white/[0.06] transition-colors" title="Suspend">
                        <Ban className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 rounded text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StorageTab() {
  const storageItems = [
    { name: 'APK Files', used: 4.2, total: 50, color: 'blue' as const },
    { name: 'Splash Screens', used: 0.8, total: 10, color: 'amber' as const },
    { name: 'App Icons', used: 0.2, total: 5, color: 'green' as const },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Storage Management</h1>
        <p className="text-white/50 text-sm mt-1">Monitor and manage stored files</p>
      </div>

      {/* Total storage */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold">Total Storage</h2>
            <p className="text-xs text-white/40 mt-0.5">Across all users and builds</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">5.2 GB</div>
            <div className="text-xs text-white/40">of 100 GB</div>
          </div>
        </div>
        <ProgressBar value={5.2} max={100} showLabel color="blue" />
      </div>

      {/* Breakdown */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {storageItems.map(item => (
          <div key={item.name} className="card">
            <div className="flex items-center gap-3 mb-4">
              <Database className={cn('w-5 h-5', item.color === 'blue' ? 'text-blue-400' : item.color === 'amber' ? 'text-amber-400' : 'text-emerald-400')} />
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <div className="text-xl font-bold mb-1">{item.used} GB</div>
            <div className="text-xs text-white/40 mb-3">of {item.total} GB allocated</div>
            <ProgressBar value={item.used} max={item.total} color={item.color} />
          </div>
        ))}
      </div>

      {/* Cleanup */}
      <div className="card border-amber-500/10 bg-amber-500/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            <div>
              <div className="text-sm font-medium">847 expired APK files</div>
              <div className="text-xs text-white/40">Files older than 7 days (free users) · 2.1 GB can be freed</div>
            </div>
          </div>
          <button className="btn-primary text-xs py-2 px-4">
            <Trash2 className="w-3.5 h-3.5" />
            Clean Up
          </button>
        </div>
      </div>
    </div>
  )
}

function SecurityTab() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Security</h1>
        <p className="text-white/50 text-sm mt-1">Monitor threats and access controls</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Rate limiting */}
        <div className="card">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            Rate Limiting
          </h2>
          <div className="space-y-3">
            {[
              { label: 'API requests blocked (24h)', value: '234', color: 'text-amber-400' },
              { label: 'Suspicious URLs detected', value: '12', color: 'text-red-400' },
              { label: 'Build requests throttled', value: '56', color: 'text-violet-400' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                <span className="text-sm text-white/60">{s.label}</span>
                <span className={cn('text-sm font-semibold', s.color)}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent security events */}
        <div className="card">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            Recent Events
          </h2>
          <div className="space-y-3">
            {[
              { event: 'Malicious URL blocked', severity: 'high', time: '2m ago' },
              { event: 'Rate limit exceeded', severity: 'medium', time: '15m ago' },
              { event: 'Failed login attempt (×5)', severity: 'medium', time: '1h ago' },
              { event: 'APK scan completed', severity: 'low', time: '2h ago' },
            ].map((e, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-white/[0.04] last:border-0">
                <div className={cn(
                  'w-2 h-2 rounded-full flex-shrink-0',
                  e.severity === 'high' ? 'bg-red-400' : e.severity === 'medium' ? 'bg-amber-400' : 'bg-blue-400'
                )} />
                <div className="flex-1 text-sm text-white/60">{e.event}</div>
                <div className="text-xs text-white/30">{e.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
