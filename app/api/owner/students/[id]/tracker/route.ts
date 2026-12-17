import { NextResponse } from 'next/server'
import { getOwnerAccess } from '@/lib/owner-access'
import { isRecord, isUuid, readJsonBody } from '@/lib/lakshya-api'
import { createAdminClient } from '@/lib/supabase/admin'
import type { StudentTrackerStatus } from '@/lib/owner-students'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type RouteContext = { params: Promise<{ id: string }> }
const validStatuses = new Set<StudentTrackerStatus>([
  'interested_bitm',
  'interested_ku',
  'needs_counseling',
  'not_interested',
  'not_tracked',
])

function errorResponse(status: number, message: string) {
  return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const access = await getOwnerAccess()
  if (!access.configured) return errorResponse(503, 'Admin access is not configured.')
  if (!access.user) return errorResponse(401, 'Sign in to continue.')
  if (!access.authorized) return errorResponse(403, 'This account is not authorized.')

  const { id } = await params
  if (!isUuid(id)) return errorResponse(404, 'Student record not found.')
  const body = await readJsonBody(request, 2_000)
  const status = isRecord(body) && typeof body.status === 'string' ? body.status : ''
  if (!validStatuses.has(status as StudentTrackerStatus)) return errorResponse(400, 'Choose a valid student tracker status.')

  const client = createAdminClient()
  if (status === 'not_tracked') {
    const { error } = await client.from('lakshya_student_trackers').delete().eq('student_id', id)
    if (error) return errorResponse(503, 'Student tracker status could not be updated.')
    return NextResponse.json({ status }, { headers: { 'Cache-Control': 'private, no-store' } })
  }

  const { error } = await client.from('lakshya_student_trackers').upsert({
    student_id: id,
    status,
    updated_by: access.user.id,
    updated_at: new Date().toISOString(),
  }, { onConflict: 'student_id' })
  if (error) return errorResponse(503, 'Student tracker status could not be updated.')

  return NextResponse.json({ status }, { headers: { 'Cache-Control': 'private, no-store' } })
}
