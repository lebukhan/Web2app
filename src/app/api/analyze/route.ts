import { NextRequest, NextResponse } from 'next/server'
import { isValidUrl } from '@/lib/utils'
import type { WebsiteAnalysis } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    if (!isValidUrl(url)) {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
    }

    // URL safety check
    const blocked = [
      'localhost', '127.0.0.1', '0.0.0.0', '::1',
      '10.', '192.168.', '172.16.',
    ]
    const hostname = new URL(url).hostname
    if (blocked.some(b => hostname === b || hostname.startsWith(b))) {
      return NextResponse.json({ error: 'Private or loopback URLs are not allowed' }, { status: 403 })
    }

    // In production: fetch URL, parse metadata, check SSL, test responsiveness
    // For MVP: return mocked analysis
    const analysis: WebsiteAnalysis = {
      url,
      title: hostname.replace('www.', '').split('.')[0],
      description: `Mobile app for ${hostname}`,
      favicon: undefined,
      isMobileResponsive: true,
      hasSSL: url.startsWith('https'),
      isAvailable: true,
      themeColor: '#3b82f6',
      loadTime: 1.5,
    }

    return NextResponse.json({ success: true, analysis })
  } catch (err) {
    console.error('Analysis error:', err)
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
  }
}
