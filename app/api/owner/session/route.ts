import { NextResponse } from 'next/server'
import { getOwnerAccess } from '@/lib/owner-access'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET() {
  const access = await getOwnerAccess()
  if (!access.configured) {
    return NextResponse.json({ error: 'Owner access is not configured.' }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } })
  }
  if (!access.user) {
    return NextResponse.json({ error: 'Sign in to continue.' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } })
  }
  if (!access.authorized) {
    return NextResponse.json({ error: 'This account is not authorized.' }, { status: 403, headers: { 'Cache-Control': 'private, no-store' } })
  }
  return NextResponse.json({ authorized: true }, { headers: { 'Cache-Control': 'private, no-store' } })
}
