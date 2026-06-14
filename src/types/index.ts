export type BuildStatus = 'preparing' | 'analyzing' | 'building' | 'signing' | 'completed' | 'failed'

export type ThemeMode = 'light' | 'dark' | 'system'

export type NavigationType = 'bottom' | 'side' | 'none'

export type PlanType = 'free' | 'pro' | 'business'

export interface AppConfig {
  // App Information
  appName: string
  packageName: string
  description: string
  versionName: string
  versionCode: number
  websiteUrl: string

  // Branding
  iconUrl?: string
  splashUrl?: string
  primaryColor: string
  themeMode: ThemeMode

  // Navigation
  navigationType: NavigationType
  backButtonBehavior: 'exit' | 'navigate'

  // Features
  pushNotifications: boolean
  pullToRefresh: boolean
  offlinePage: boolean
  fullscreen: boolean
  externalLinkHandling: 'browser' | 'in-app'
  fileUpload: boolean
  cameraPermission: boolean
  locationPermission: boolean
}

export interface WebsiteAnalysis {
  url: string
  title: string
  description: string
  favicon?: string
  isMobileResponsive: boolean
  hasSSL: boolean
  isAvailable: boolean
  themeColor?: string
  loadTime: number
}

export interface AppBuild {
  id: string
  userId: string
  appName: string
  packageName: string
  websiteUrl: string
  status: BuildStatus
  progress: number
  apkUrl?: string
  apkSize?: number
  iconUrl?: string
  version: string
  createdAt: Date
  updatedAt: Date
  config: AppConfig
}

export interface User {
  id: string
  name: string
  email: string
  image?: string
  plan: PlanType
  appsCreated: number
  appsLimit: number
  createdAt: Date
}

export interface PricingTier {
  id: PlanType
  name: string
  price: number
  yearlyPrice: number
  description: string
  features: string[]
  limitations: string[]
  highlighted: boolean
  cta: string
}

export interface AdminStats {
  totalUsers: number
  activeUsers: number
  totalApps: number
  appsToday: number
  totalDownloads: number
  storageUsed: number
  revenue: number
}
