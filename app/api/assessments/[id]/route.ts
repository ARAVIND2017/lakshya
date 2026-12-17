import { NextResponse } from 'next/server'
import { programmes } from '@/lib/lakshya-engine'
import { createAdminClient } from '@/lib/supabase/admin'
import { isRateLimited, isRecord, isUuid, normalizeAnswers, normalizeSelected, readJsonBody } from '@/lib/lakshya-api'

export const runtime = 'nodejs'

type RouteContext = { params: Promise<{ id: string }> }
const programmeIds = new Set(programmes.map((programme) => programme.id))

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params
  if (!isUuid(id)) return NextResponse.json({ error: 'Assessment not found.' }, { status: 404 })

  const body = await readJsonBody(request)
  if (!isRecord(body)) return NextResponse.json({ error: 'Invalid assessment update.' }, { status: 400 })

  const answers = normalizeAnswers(body.answers)
  const selected = normalizeSelected(body.selectedProgrammes)
  if (!answers || !selected || selected.some((programmeId) => !programmeIds.has(programmeId)) || (body.completed !== undefined && typeof body.completed !== 'boolean')) {
    return NextResponse.json({ error: 'Invalid assessment update.' }, { status: 400 })
  }

  const updatedAt = new Date().toISOString()
  const assessmentState: Record<string, unknown> = { answered: Object.keys(answers), updatedAt }
  if (body.completed === true) assessmentState.completedAt = updatedAt

  try {
    if (await isRateLimited(request, 'assessment_update', 60, 100, id)) {
      return NextResponse.json({ error: 'Too many updates. Please wait a moment and try again.' }, { status: 429 })
    }

    const { data, error } = await createAdminClient()
      .from('lakshya_assessments')
      .update({ answers, selected_programmes: selected, assessment_state: assessmentState, updated_at: updatedAt })
      .eq('id', id)
      .select('id')
      .maybeSingle()

    if (error) return NextResponse.json({ error: 'We could not save your progress. Please try again.' }, { status: 503 })
    if (!data) return NextResponse.json({ error: 'Assessment not found.' }, { status: 404 })
    return NextResponse.json({ saved: true })
  } catch {
    return NextResponse.json({ error: 'We could not save your progress. Please try again.' }, { status: 503 })
  }
}
