import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  // In production: verify session, fetch from DB
  return NextResponse.json({
    success: true,
    apps: [],
    total: 0,
    page: 1,
    limit: 20,
  })
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const appId = searchParams.get('id')

  if (!appId) {
    return NextResponse.json({ error: 'App ID required' }, { status: 400 })
  }

  // In production: verify ownership, delete from storage & DB
  return NextResponse.json({ success: true })
}
