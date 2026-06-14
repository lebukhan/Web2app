import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/ui/Navbar'

export const metadata: Metadata = {
  title: 'AppForge — Turn Any Website Into an Android App Instantly',
  description: 'Convert your website into a fully customizable Android application without writing a single line of code. Generate, customize, and download your APK in minutes.',
  keywords: 'website to app, convert website to android, apk generator, webview app, website to apk',
  authors: [{ name: 'AppForge' }],
  openGraph: {
    title: 'AppForge — Website to Android APK Converter',
    description: 'Convert any website into a native Android app in minutes.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#0a0a0f] text-white antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
