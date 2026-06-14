'use client'

import { useState } from 'react'
import { Info, Smartphone, Palette, Bell, Settings2, Globe, ChevronRight } from 'lucide-react'
import type { AppConfig, WebsiteAnalysis } from '@/types'
import { cn, generatePackageName, slugify } from '@/lib/utils'

interface CustomizeStepProps {
  analysis: WebsiteAnalysis
  onSubmit: (config: AppConfig) => void
}

const TABS = [
  { id: 'info', label: 'App Info', icon: Info },
  { id: 'branding', label: 'Branding', icon: Palette },
  { id: 'navigation', label: 'Navigation', icon: Smartphone },
  { id: 'advanced', label: 'Advanced', icon: Settings2 },
] as const

type TabId = typeof TABS[number]['id']

const COLORS = [
  '#3b82f6', '#8b5cf6', '#ec4899', '#ef4444',
  '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#06b6d4', '#6366f1',
]

export function CustomizeStep({ analysis, onSubmit }: CustomizeStepProps) {
  const [activeTab, setActiveTab] = useState<TabId>('info')
  const [config, setConfig] = useState<AppConfig>({
    appName: analysis.title || 'My App',
    packageName: generatePackageName(
      analysis.title || 'MyApp',
      new URL(analysis.url).hostname
    ),
    description: analysis.description || '',
    versionName: '1.0.0',
    versionCode: 1,
    websiteUrl: analysis.url,
    primaryColor: analysis.themeColor || '#3b82f6',
    themeMode: 'system',
    navigationType: 'bottom',
    backButtonBehavior: 'navigate',
    pushNotifications: false,
    pullToRefresh: true,
    offlinePage: true,
    fullscreen: false,
    externalLinkHandling: 'browser',
    fileUpload: false,
    cameraPermission: false,
    locationPermission: false,
  })

  const update = <K extends keyof AppConfig>(key: K, value: AppConfig[K]) =>
    setConfig(prev => ({ ...prev, [key]: value }))

  const handleSubmit = () => onSubmit(config)

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-1">Customize Your App</h2>
        <p className="text-white/50 text-sm">Configure every aspect of your Android application</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sidebar tabs */}
        <div className="space-y-1">
          {TABS.map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/[0.04]'
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            )
          })}

          {/* Preview card */}
          <div className="mt-6 p-4 glass rounded-xl border border-white/[0.06]">
            <p className="text-xs text-white/30 mb-3 font-medium">App Preview</p>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: config.primaryColor }}
              >
                {config.appName.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-semibold text-white truncate max-w-[120px]">
                  {config.appName || 'App Name'}
                </div>
                <div className="text-xs text-white/40 truncate max-w-[120px]">
                  {config.packageName}
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <Globe className="w-3 h-3 text-white/30" />
                <span className="text-xs text-white/30 truncate">
                  {new URL(config.websiteUrl).hostname}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main panel */}
        <div className="lg:col-span-2">
          <div className="card min-h-[400px]">
            {activeTab === 'info' && (
              <InfoTab config={config} update={update} />
            )}
            {activeTab === 'branding' && (
              <BrandingTab config={config} update={update} colors={COLORS} />
            )}
            {activeTab === 'navigation' && (
              <NavigationTab config={config} update={update} />
            )}
            {activeTab === 'advanced' && (
              <AdvancedTab config={config} update={update} />
            )}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8 flex justify-end">
        <button onClick={handleSubmit} className="btn-primary">
          Generate APK
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm font-semibold text-white/50 uppercase tracking-widest mb-4">{children}</h3>
}

function Field({
  label, hint, children,
}: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium text-white/80 mb-1.5">{label}</label>
      {hint && <p className="text-xs text-white/30 mb-2">{hint}</p>}
      {children}
    </div>
  )
}

function Toggle({ checked, onChange, label, description }: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
      <div>
        <div className="text-sm font-medium text-white/80">{label}</div>
        {description && <div className="text-xs text-white/35 mt-0.5">{description}</div>}
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0',
          checked ? 'bg-blue-500' : 'bg-white/10'
        )}
      >
        <span className={cn(
          'absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200',
          checked && 'translate-x-5'
        )} />
      </button>
    </div>
  )
}

function InfoTab({ config, update }: { config: AppConfig; update: <K extends keyof AppConfig>(k: K, v: AppConfig[K]) => void }) {
  return (
    <div>
      <SectionTitle>Application Information</SectionTitle>
      <Field label="App Name" hint="The name displayed on the user's home screen">
        <input
          className="input-field"
          value={config.appName}
          onChange={e => {
            update('appName', e.target.value)
            if (config.websiteUrl) {
              try {
                update('packageName', generatePackageName(e.target.value, new URL(config.websiteUrl).hostname))
              } catch {}
            }
          }}
          placeholder="My Awesome App"
        />
      </Field>
      <Field label="Package Name" hint="Unique Android identifier (e.g. com.mycompany.myapp)">
        <input
          className="input-field font-mono text-sm"
          value={config.packageName}
          onChange={e => update('packageName', e.target.value)}
          placeholder="com.company.myapp"
        />
      </Field>
      <Field label="App Description">
        <textarea
          className="input-field resize-none h-20"
          value={config.description}
          onChange={e => update('description', e.target.value)}
          placeholder="Short description of your app"
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Version Name">
          <input
            className="input-field"
            value={config.versionName}
            onChange={e => update('versionName', e.target.value)}
            placeholder="1.0.0"
          />
        </Field>
        <Field label="Version Code">
          <input
            className="input-field"
            type="number"
            value={config.versionCode}
            onChange={e => update('versionCode', Number(e.target.value))}
            min={1}
          />
        </Field>
      </div>
    </div>
  )
}

function BrandingTab({ config, update, colors }: {
  config: AppConfig
  update: <K extends keyof AppConfig>(k: K, v: AppConfig[K]) => void
  colors: string[]
}) {
  return (
    <div>
      <SectionTitle>Branding & Appearance</SectionTitle>

      {/* Icon upload */}
      <Field label="App Icon" hint="512×512px PNG recommended">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl border border-white/[0.08]"
            style={{ backgroundColor: config.primaryColor }}
          >
            {config.appName?.charAt(0) || 'A'}
          </div>
          <label className="btn-secondary cursor-pointer text-sm">
            <input type="file" className="hidden" accept="image/*" />
            Upload Icon
          </label>
        </div>
      </Field>

      {/* Splash upload */}
      <Field label="Splash Screen" hint="1080×1920px PNG recommended (Pro feature)">
        <label className="flex items-center justify-center w-full h-24 border-2 border-dashed border-white/[0.08] rounded-xl cursor-pointer hover:border-white/20 transition-colors">
          <input type="file" className="hidden" accept="image/*" />
          <div className="text-center">
            <div className="text-sm text-white/30">Click to upload splash screen</div>
            <div className="text-xs text-white/20 mt-1">PNG, JPG up to 5MB</div>
          </div>
        </label>
      </Field>

      {/* Color */}
      <Field label="Primary Color">
        <div className="flex flex-wrap gap-2 mb-3">
          {colors.map(color => (
            <button
              key={color}
              className={cn(
                'w-8 h-8 rounded-lg transition-all duration-200',
                config.primaryColor === color && 'ring-2 ring-white ring-offset-2 ring-offset-[#111118] scale-110'
              )}
              style={{ backgroundColor: color }}
              onClick={() => update('primaryColor', color)}
              title={color}
            />
          ))}
          <label className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center cursor-pointer hover:border-white/20 transition-colors">
            <input type="color" className="sr-only" value={config.primaryColor} onChange={e => update('primaryColor', e.target.value)} />
            <span className="text-[10px] text-white/40">+</span>
          </label>
        </div>
        <input
          className="input-field text-sm font-mono"
          value={config.primaryColor}
          onChange={e => update('primaryColor', e.target.value)}
          placeholder="#3b82f6"
        />
      </Field>

      {/* Theme mode */}
      <Field label="Theme Mode">
        <div className="flex gap-2">
          {(['light', 'dark', 'system'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => update('themeMode', mode)}
              className={cn(
                'flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 capitalize',
                config.themeMode === mode
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                  : 'bg-white/[0.04] border-white/[0.06] text-white/50 hover:text-white hover:border-white/10'
              )}
            >
              {mode}
            </button>
          ))}
        </div>
      </Field>
    </div>
  )
}

function NavigationTab({ config, update }: {
  config: AppConfig
  update: <K extends keyof AppConfig>(k: K, v: AppConfig[K]) => void
}) {
  return (
    <div>
      <SectionTitle>Navigation & UX</SectionTitle>

      <Field label="Navigation Type">
        <div className="grid grid-cols-3 gap-2">
          {([
            { id: 'bottom', label: 'Bottom Nav', desc: 'Tab bar at bottom' },
            { id: 'side', label: 'Side Menu', desc: 'Hamburger drawer' },
            { id: 'none', label: 'None', desc: 'Minimal, clean' },
          ] as const).map(nav => (
            <button
              key={nav.id}
              onClick={() => update('navigationType', nav.id)}
              className={cn(
                'p-3 rounded-xl border text-left transition-all duration-200',
                config.navigationType === nav.id
                  ? 'bg-blue-500/10 border-blue-500/30'
                  : 'bg-white/[0.04] border-white/[0.06] hover:border-white/10'
              )}
            >
              <div className={cn('text-sm font-medium', config.navigationType === nav.id ? 'text-blue-400' : 'text-white/70')}>
                {nav.label}
              </div>
              <div className="text-xs text-white/30 mt-0.5">{nav.desc}</div>
            </button>
          ))}
        </div>
      </Field>

      <Field label="Back Button Behavior">
        <div className="flex gap-2">
          {([
            { id: 'navigate', label: 'Navigate Back' },
            { id: 'exit', label: 'Exit App' },
          ] as const).map(opt => (
            <button
              key={opt.id}
              onClick={() => update('backButtonBehavior', opt.id)}
              className={cn(
                'flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all',
                config.backButtonBehavior === opt.id
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                  : 'bg-white/[0.04] border-white/[0.06] text-white/50 hover:text-white'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </Field>

      <Field label="External Links">
        <div className="flex gap-2">
          {([
            { id: 'browser', label: 'Open in Browser' },
            { id: 'in-app', label: 'Open In-App' },
          ] as const).map(opt => (
            <button
              key={opt.id}
              onClick={() => update('externalLinkHandling', opt.id)}
              className={cn(
                'flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all',
                config.externalLinkHandling === opt.id
                  ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                  : 'bg-white/[0.04] border-white/[0.06] text-white/50 hover:text-white'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </Field>
    </div>
  )
}

function AdvancedTab({ config, update }: {
  config: AppConfig
  update: <K extends keyof AppConfig>(k: K, v: AppConfig[K]) => void
}) {
  return (
    <div>
      <SectionTitle>Advanced Features</SectionTitle>
      <div className="space-y-1">
        <Toggle
          checked={config.pushNotifications}
          onChange={v => update('pushNotifications', v)}
          label="Push Notifications"
          description="Firebase FCM integration for push alerts"
        />
        <Toggle
          checked={config.pullToRefresh}
          onChange={v => update('pullToRefresh', v)}
          label="Pull to Refresh"
          description="Swipe down to reload page content"
        />
        <Toggle
          checked={config.offlinePage}
          onChange={v => update('offlinePage', v)}
          label="Offline Page"
          description="Show custom page when no internet"
        />
        <Toggle
          checked={config.fullscreen}
          onChange={v => update('fullscreen', v)}
          label="Fullscreen Mode"
          description="Hide status bar for immersive experience"
        />
        <Toggle
          checked={config.fileUpload}
          onChange={v => update('fileUpload', v)}
          label="File Upload Support"
          description="Allow users to upload files from device"
        />
        <Toggle
          checked={config.cameraPermission}
          onChange={v => update('cameraPermission', v)}
          label="Camera Permission"
          description="Required for QR codes, photo uploads"
        />
        <Toggle
          checked={config.locationPermission}
          onChange={v => update('locationPermission', v)}
          label="Location Permission"
          description="Access GPS for location-based features"
        />
      </div>
    </div>
  )
}
