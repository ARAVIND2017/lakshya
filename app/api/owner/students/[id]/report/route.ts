import { NextResponse } from 'next/server'
import { getOwnerAccess } from '@/lib/owner-access'
import { isRecord, isUuid, normalizeAnswers, normalizeSelected } from '@/lib/lakshya-api'
import { createAdminClient } from '@/lib/supabase/admin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type RouteContext = { params: Promise<{ id: string }> }

function errorResponse(status: number, message: string) {
  return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

export async function GET(_request: Request, { params }: RouteContext) {
  const access = await getOwnerAccess()
  if (!access.configured) return errorResponse(503, 'Admin access is not configured.')
  if (!access.user) return errorResponse(401, 'Sign in to continue.')
  if (!access.authorized) return errorResponse(403, 'This account is not authorized.')

  const { id } = await params
  if (!isUuid(id)) return errorResponse(404, 'Student report not found.')

  const { data: row, error } = await createAdminClient()
    .from('lakshya_assessments')
    .select('id,profile,answers,selected_programmes,assessment_state,created_at')
    .eq('id', id)
    .maybeSingle()
  if (error) return errorResponse(503, 'Student report could not be loaded.')
  if (!row) return errorResponse(404, 'Student report not found.')

  const savedProfile = isRecord(row.profile) ? row.profile : {}
  const text = (value: unknown) => typeof value === 'string' ? value : ''
  const exploreFields = Array.isArray(savedProfile.exploreFields)
    ? savedProfile.exploreFields.filter((item): item is string => typeof item === 'string')
    : []
  const answers = normalizeAnswers(row.answers)
  const selected = normalizeSelected(row.selected_programmes)
  if (!answers || !selected) return errorResponse(500, 'Student report data is invalid.')

  const { data: trackerRow, error: trackerError } = await createAdminClient()
    .from('lakshya_student_trackers')
    .select('status')
    .eq('student_id', id)
    .maybeSingle()
  if (trackerError) return errorResponse(503, 'Student tracker status could not be loaded.')

  return NextResponse.json({
    profile: {
      fullName: text(savedProfile.fullName),
      email: text(savedProfile.email),
      countryCode: text(savedProfile.countryCode),
      phone: text(savedProfile.phone),
      fullPhone: text(savedProfile.fullPhone),
      institution: text(savedProfile.institution),
      level: text(savedProfile.level),
      stream: text(savedProfile.stream),
      subject: text(savedProfile.subject),
      degree: text(savedProfile.degree),
      specialisation: text(savedProfile.specialisation),
      exploreFields,
    },
    answers,
    selected,
    recordId: row.id,
    trackerStatus: trackerRow?.status || 'not_tracked',
    completed: isRecord(row.assessment_state) && Boolean(row.assessment_state.completedAt),
    createdAt: text(row.created_at),
  }, { headers: { 'Cache-Control': 'private, no-store' } })
}
