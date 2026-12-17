import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { getOwnerAccess } from '@/lib/owner-access'
import {
  ownerStudentCsv,
  studentTrackerStatusLabels,
  toOwnerStudent,
  type OwnerStudent,
  type StudentTrackerStatus,
} from '@/lib/owner-students'
import { programmes } from '@/lib/lakshya-engine'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const columns = 'id,profile,answers,selected_programmes,assessment_state,created_at'
const pageSize = 50
const exportLimit = 10_000
type BranchCount = { id: string; name: string; total: number; completed: number }
type TrackerCounts = Record<StudentTrackerStatus, number>

function ownerError(status: number, message: string) {
  return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'private, no-store' } })
}

function queryStudents(search: string, programme: string, start: number, end: number, withCount = false) {
  let query = createAdminClient()
    .from('lakshya_assessments')
    .select(columns, withCount ? { count: 'exact' } : undefined)
    .order('created_at', { ascending: false })
    .range(start, end)

  if (search) {
    const field = search.includes('@') ? 'profile->>email' : 'profile->>fullName'
    query = query.ilike(field, `%${search}%`)
  }
  if (programme) query = query.contains('selected_programmes', [programme])
  return query
}

async function attachTrackerStatuses(students: OwnerStudent[]) {
  const statuses = new Map<string, StudentTrackerStatus>()
  const client = createAdminClient()
  for (let start = 0; start < students.length; start += 500) {
    const ids = students.slice(start, start + 500).map((student) => student.id)
    if (!ids.length) continue
    const { data, error } = await client
      .from('lakshya_student_trackers')
      .select('student_id,status')
      .in('student_id', ids)
    if (error) throw new Error('Student tracker records could not be loaded.')
    for (const row of data || []) {
      if (row.status in studentTrackerStatusLabels) statuses.set(row.student_id, row.status as StudentTrackerStatus)
    }
  }
  return students.map((student) => ({ ...student, trackerStatus: statuses.get(student.id) || 'not_tracked' }))
}

async function loadStudents(search: string, programme: string) {
  const students = []
  let hasMore = false

  for (let start = 0; start < exportLimit; start += 1000) {
    const { data, error } = await queryStudents(search, programme, start, Math.min(start + 999, exportLimit - 1))
    if (error) throw new Error('Student records could not be loaded.')
    const batch = data || []
    students.push(...batch.map((row) => toOwnerStudent(row as Record<string, unknown>)))
    if (batch.length < 1000) break
    if (start + 1000 >= exportLimit) hasMore = true
  }

  return { students: await attachTrackerStatuses(students), hasMore }
}

function countBranches(students: OwnerStudent[]): BranchCount[] {
  const counts = new Map<string, BranchCount>()
  for (const student of students) {
    const recommendation = student.recommendation
    if (!recommendation) continue
    const existing = counts.get(recommendation.id) || {
      id: recommendation.id,
      name: recommendation.name,
      total: 0,
      completed: 0,
    }
    existing.total += 1
    if (student.completed) existing.completed += 1
    counts.set(recommendation.id, existing)
  }
  return [...counts.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
}

function countTrackerStatuses(students: OwnerStudent[]): TrackerCounts {
  const counts: TrackerCounts = {
    interested_bitm: 0,
    interested_ku: 0,
    needs_counseling: 0,
    not_interested: 0,
    not_tracked: 0,
  }
  for (const student of students) counts[student.trackerStatus] += 1
  return counts
}

export async function GET(request: Request) {
  const access = await getOwnerAccess()
  if (!access.configured) return ownerError(503, 'Owner access is not configured.')
  if (!access.user) return ownerError(401, 'Sign in to continue.')
  if (!access.authorized) return ownerError(403, 'This account is not authorized.')

  const url = new URL(request.url)
  const search = (url.searchParams.get('q') || '').trim().replace(/[^\p{L}\p{N}\s@.'-]/gu, '').slice(0, 80)
  const selectedProgramme = url.searchParams.get('programme') || ''
  const programme = programmes.some((item) => item.id === selectedProgramme) ? selectedProgramme : ''
  const requestedBranch = url.searchParams.get('branch') || ''
  const branch = programmes.some((item) => item.id === requestedBranch) ? requestedBranch : ''
  const requestedTracker = url.searchParams.get('tracker') || ''
  const tracker: StudentTrackerStatus | '' = Object.prototype.hasOwnProperty.call(studentTrackerStatusLabels, requestedTracker)
    ? requestedTracker as StudentTrackerStatus
    : ''
  const exportFormat = url.searchParams.get('export')
  if (exportFormat === 'csv' || exportFormat === 'json') {
    let loaded: Awaited<ReturnType<typeof loadStudents>>
    try {
      loaded = await loadStudents(search, programme)
    } catch {
      return ownerError(500, 'Student records could not be loaded.')
    }
    const branchStudents = branch ? loaded.students.filter((student) => student.recommendation?.id === branch) : loaded.students
    const students = tracker
      ? branchStudents.filter((student) => student.trackerStatus === tracker)
      : branchStudents
    const hasMore = loaded.hasMore

    if (exportFormat === 'json') {
      return NextResponse.json({ students, hasMore }, {
        headers: { 'Cache-Control': 'private, no-store' },
      })
    }

    return new Response(ownerStudentCsv(students), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="find-your-lakshya-students.csv"',
        'Cache-Control': 'private, no-store',
        'X-Export-Limit-Reached': hasMore ? 'true' : 'false',
      },
    })
  }

  const pageValue = Number(url.searchParams.get('page') || 1)
  const page = Number.isInteger(pageValue) ? Math.min(Math.max(pageValue, 1), 20_000) : 1
  if (branch || tracker) {
    let loaded: Awaited<ReturnType<typeof loadStudents>>
    try {
      loaded = await loadStudents(search, programme)
    } catch {
      return ownerError(500, 'Student records could not be loaded.')
    }
    const branchStudents = branch ? loaded.students.filter((student) => student.recommendation?.id === branch) : loaded.students
    const allMatching = tracker
      ? branchStudents.filter((student) => student.trackerStatus === tracker)
      : branchStudents
    const start = (page - 1) * pageSize
    return NextResponse.json({
      students: allMatching.slice(start, start + pageSize),
      total: allMatching.length,
      page,
      pageSize,
      pages: Math.max(1, Math.ceil(allMatching.length / pageSize)),
      branches: countBranches(allMatching),
      trackerCounts: countTrackerStatuses(branchStudents),
      analyticsLimited: loaded.hasMore,
    }, { headers: { 'Cache-Control': 'private, no-store' } })
  }

  const { data, error, count } = await queryStudents(search, programme, (page - 1) * pageSize, page * pageSize - 1, true)
  if (error) return ownerError(500, 'Student records could not be loaded.')

  let pageStudents: OwnerStudent[]
  try {
    pageStudents = await attachTrackerStatuses((data || []).map((row) => toOwnerStudent(row as Record<string, unknown>)))
  } catch {
    return ownerError(500, 'Student tracker records could not be loaded.')
  }

  let loaded: Awaited<ReturnType<typeof loadStudents>>
  try {
    loaded = await loadStudents(search, programme)
  } catch {
    return ownerError(500, 'Student analytics could not be loaded.')
  }

  return NextResponse.json({
    students: pageStudents,
    total: count || 0,
    page,
    pageSize,
    pages: Math.max(1, Math.ceil((count || 0) / pageSize)),
    branches: countBranches(loaded.students),
    trackerCounts: countTrackerStatuses(loaded.students),
    analyticsLimited: loaded.hasMore,
  }, { headers: { 'Cache-Control': 'private, no-store' } })
}
