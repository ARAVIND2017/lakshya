import { NextResponse } from 'next/server'
import { programmes } from '@/lib/lakshya-engine'
import { createAdminClient } from '@/lib/supabase/admin'
import { isRateLimited, isRecord, normalizeProfile, normalizeSelected, readJsonBody } from '@/lib/lakshya-api'

export const runtime = 'nodejs'

const programmeIds = new Set(programmes.map((programme) => programme.id))

export async function POST(request: Request) {
  const body = await readJsonBody(request)
  if (!isRecord(body)) return NextResponse.json({ error: 'Please check the profile details and try again.' }, { status: 400 })

  const profile = normalizeProfile(body.profile)
  const selected = normalizeSelected(body.selectedProgrammes)
  if (!profile || !selected || selected.some((id) => !programmeIds.has(id))) {
    return NextResponse.json({ error: 'Please check the profile details and try again.' }, { status: 400 })
  }

  try {
    if (await isRateLimited(request, 'assessment_create', 600, 500)) {
      return NextResponse.json({ error: 'Too many attempts. Please wait a few minutes and try again.' }, { status: 429 })
    }

    const supabase = createAdminClient()
    const { data, error } = await supabase.from('lakshya_assessments').insert({
      profile: { ...profile, fullPhone: `${profile.countryCode}${profile.phone}` },
      answers: {},
      selected_programmes: selected,
      assessment_state: { answered: [], startedAt: new Date().toISOString() },
    }).select('id').single()

    if (error || !data) return NextResponse.json({ error: 'We could not save your profile. Please try again.' }, { status: 503 })
    return NextResponse.json({ id: data.id }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'We could not save your profile. Please try again.' }, { status: 503 })
  }
}
