import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { isRecord, readJsonBody } from '@/lib/lakshya-api'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  const body = await readJsonBody(request, 4_000)
  if (!isRecord(body) || typeof body.countryCode !== 'string' || typeof body.phone !== 'string') {
    return NextResponse.json({ error: 'Enter a valid mobile number.' }, { status: 400 })
  }

  const digits = body.phone.replace(/\D/g, '')
  if (!['+91', '+1', '+44', '+61'].includes(body.countryCode) || digits.length < 7 || digits.length > 20) {
    return NextResponse.json({ error: 'Enter a valid mobile number.' }, { status: 400 })
  }

  try {
    const fullPhone = `${body.countryCode}${digits}`
    const { data, error } = await createAdminClient()
      .from('lakshya_assessments')
      .select('id,profile,answers,selected_programmes,assessment_state,created_at')
      .filter('profile->>fullPhone', 'eq', fullPhone)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) return NextResponse.json({ error: 'We could not search for your report. Please try again.' }, { status: 503 })
    if (!data) return NextResponse.json({ error: 'No saved report found for this mobile number.' }, { status: 404 })
    return NextResponse.json({ report: data })
  } catch {
    return NextResponse.json({ error: 'We could not search for your report. Please try again.' }, { status: 503 })
  }
}
