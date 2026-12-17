import { NextResponse } from 'next/server'
import { getOwnerAccess, isOwnerEmail, ownerEmailsConfigured } from '@/lib/owner-access'
import { isRateLimited, isRecord, readJsonBody } from '@/lib/lakshya-api'
import { createAdminClient } from '@/lib/supabase/admin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Request could not be completed.' }, { status: 403 })
  }

  const body = await readJsonBody(request, 4_000)
  const email = isRecord(body) && typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
  }
  if (!ownerEmailsConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: 'Owner setup is temporarily unavailable.' }, { status: 503 })
  }

  try {
    if (await isRateLimited(request, 'owner_invite', 600, 3)) {
      return NextResponse.json({ error: 'Too many invitation requests. Please wait before trying again.' }, { status: 429, headers: { 'Cache-Control': 'private, no-store' } })
    }
  } catch {
    return NextResponse.json({ error: 'Owner setup is temporarily unavailable.' }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } })
  }

  if (isOwnerEmail(email)) {
    try {
      const redirectTo = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || new URL('/auth/callback', request.url).toString()
      await createAdminClient().auth.admin.inviteUserByEmail(email, { redirectTo })
    } catch {
      return NextResponse.json({ message: 'If this email is approved for owner access, a secure setup link will be sent.' }, {
        status: 202,
        headers: { 'Cache-Control': 'private, no-store' },
      })
    }
  }

  return NextResponse.json({ message: 'If this email is approved for owner access, a secure setup link will be sent.' }, {
    status: 202,
    headers: { 'Cache-Control': 'private, no-store' },
  })
}
