import { normalizeAnswers, normalizeSelected, isRecord } from '@/lib/lakshya-api'
import { scoreAssessment } from '@/lib/lakshya-engine'
import { studentTrackerStatusLabels, type StudentTrackerStatus } from '@/lib/student-tracker'

export { studentTrackerStatusLabels, type StudentTrackerStatus } from '@/lib/student-tracker'

export type OwnerStudent = {
  id: string
  name: string
  email: string
  phone: string
  institution: string
  level: string
  stream: string
  subject: string
  selectedPathways: { id: string; name: string; match: number | null }[]
  recommendation: { id: string; name: string; match: number; topArea: string } | null
  completed: boolean
  createdAt: string
  trackerStatus: StudentTrackerStatus
}

const text = (value: unknown) => typeof value === 'string' ? value.trim() : ''

export function toOwnerStudent(row: Record<string, unknown>): OwnerStudent {
  const profile = isRecord(row.profile) ? row.profile : {}
  const answers = normalizeAnswers(row.answers) || {}
  const selected = normalizeSelected(row.selected_programmes) || []
  const id = text(row.id)
  const scored = scoreAssessment(answers, selected, {
    stream: text(profile.stream),
    subject: text(profile.subject),
    level: text(profile.level),
    degree: text(profile.degree),
    exploreFields: Array.isArray(profile.exploreFields) ? profile.exploreFields.filter((item): item is string => typeof item === 'string') : [],
  }, id)
  const recommended = scored.ranked[0]
  const state = isRecord(row.assessment_state) ? row.assessment_state : {}
  const phone = text(profile.fullPhone) || `${text(profile.countryCode)}${text(profile.phone)}`

  return {
    id,
    name: text(profile.fullName) || 'Unnamed student',
    email: text(profile.email),
    phone: phone.replace(/\D/g, ''),
    institution: text(profile.institution),
    level: text(profile.level),
    stream: text(profile.stream),
    subject: text(profile.subject),
    selectedPathways: scored.ranked
      .filter((programme) => selected.includes(programme.id))
      .map(({ id: programmeId, name, match }) => ({ id: programmeId, name, match: scored.exploredCount ? match : null })),
    recommendation: recommended && scored.exploredCount ? {
      id: recommended.id,
      name: recommended.name,
      match: recommended.match,
      topArea: recommended.topArea,
    } : null,
    completed: Boolean(state.completedAt),
    createdAt: text(row.created_at),
    trackerStatus: 'not_tracked',
  }
}

export function ownerStudentCsv(students: OwnerStudent[]) {
  const headers = ['Name', 'Email', 'Phone', 'Institution', 'Education level', 'Stream', 'Subject', 'Selected pathways', 'Top answer-alignment pathway', 'Alignment estimate (%)', 'Assessment status', 'Student tracker', 'Created at']
  const rows = students.map((student) => [
    student.name,
    student.email,
    student.phone,
    student.institution,
    student.level,
    student.stream,
    student.subject,
    student.selectedPathways.map((pathway) => `${pathway.name}${pathway.match === null ? '' : ` (${pathway.match}%)`}`).join('; '),
    student.recommendation?.name || '',
    student.recommendation?.match ?? '',
    student.completed ? 'Completed' : 'In progress',
    studentTrackerStatusLabels[student.trackerStatus],
    student.createdAt,
  ])
  const cell = (value: string | number) => {
    let safeValue = String(value ?? '')
    if (/^[\s\u0000-\u001f]*[=+\-@]/.test(safeValue)) safeValue = `'${safeValue}`
    return `"${safeValue.replace(/"/g, '""')}"`
  }
  return `\uFEFF${[headers, ...rows].map((row) => row.map(cell).join(',')).join('\r\n')}`
}
