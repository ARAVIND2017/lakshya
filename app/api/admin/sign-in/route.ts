import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isOwnerEmail, ownerLoginEmail } from '@/lib/owner-access'
import { isRateLimited, isRecord, readJsonBody } from '@/lib/lakshya-api'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function fail(status: number, error: string) {
  return NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return fail(403, 'Sign-in could not be completed.')
  }

  let limited: boolean
  try {
    limited = await isRateLimited(request, 'admin_login', 900, 8)
  } catch {
    return fail(503, 'Sign-in is temporarily unavailable.')
  }
  if (limited) return fail(429, 'Too many attempts. Wait a little and try again.')

  const body = await readJsonBody(request, 4_000)
  const username = isRecord(body) && typeof body.username === 'string' ? body.username.trim() : ''
  const password = isRecord(body) && typeof body.password === 'string' ? body.password : ''
  const email = ownerLoginEmail()
  const adminUsername = (process.env.ADMIN_USERNAME || email || '').trim().toLowerCase()
  if (!email || !isOwnerEmail(email)) return fail(503, 'Admin access is not configured.')
  if (username.toLowerCase() !== adminUsername || password.length < 1 || password.length > 128) {
    return fail(401, 'Unable to sign in. Check your username and password.')
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error || !data.user || !isOwnerEmail(data.user.email)) {
    return fail(401, 'Unable to sign in. Check your username and password.')
  }

  return NextResponse.json({ signedIn: true }, { headers: { 'Cache-Control': 'private, no-store' } })
}
