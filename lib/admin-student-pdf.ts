import { scoreAssessment, baseQuestions, adaptiveQuestions, programmes } from '@/lib/lakshya-engine'
import { studentTrackerStatusLabels, type StudentTrackerStatus } from '@/lib/student-tracker'

export type AdminStudentReportData = {
  profile: {
    fullName: string
    email: string
    countryCode: string
    phone: string
    fullPhone: string
    institution: string
    level: string
    stream: string
    subject: string
    degree: string
    specialisation: string
    exploreFields: string[]
  }
  answers: Record<string, number | string>
  selected: string[]
  recordId: string
  trackerStatus: StudentTrackerStatus
  completed: boolean
  createdAt: string
}

const ink = [24, 49, 39] as const
const forest = [40, 97, 78] as const
const muted = [91, 107, 97] as const
const line = [218, 225, 217] as const
const paper = [244, 245, 239] as const

export async function createAdminStudentPdf(data: AdminStudentReportData): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ format: 'a4', unit: 'mm' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 15
  const contentWidth = pageWidth - margin * 2
  const record = scoreAssessment(data.answers, data.selected, data.profile, data.recordId)
  const questions = new Map(
    [...baseQuestions, ...Object.values(adaptiveQuestions).flat()].map((question) => [question.id, question]),
  )
  let y = 0

  const pageHeader = () => {
    pdf.setFillColor(...forest)
    pdf.rect(0, 0, pageWidth, 25, 'F')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(12)
    pdf.setTextColor(255, 255, 255)
    pdf.text('FIND YOUR LAKSHYA', margin, 11)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.text('ADMIN STUDENT RECORD', margin, 19)
    pdf.setFontSize(8)
    pdf.text(data.profile.fullName || 'Student', pageWidth - margin, 15, { align: 'right' })
  }

  const ensureSpace = (height: number) => {
    if (y + height > pageHeight - 18) {
      pdf.addPage()
      pageHeader()
      y = 34
    }
  }

  const addSection = (title: string) => {
    ensureSpace(14)
    pdf.setFillColor(...paper)
    pdf.roundedRect(margin, y, contentWidth, 9, 1.5, 1.5, 'F')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.setTextColor(...forest)
    pdf.text(title.toUpperCase(), margin + 3, y + 6)
    y += 14
  }

  const addGrid = (items: { label: string; value: string }[], columns = 2) => {
    const gap = 4
    const cellWidth = (contentWidth - gap * (columns - 1)) / columns
    for (let start = 0; start < items.length; start += columns) {
      const row = items.slice(start, start + columns)
      const wrapped = row.map((item) => ({
        ...item,
        lines: pdf.splitTextToSize(item.value || 'Not provided', cellWidth - 8) as string[],
      }))
      const rowHeight = Math.max(15, ...wrapped.map((item) => 9 + item.lines.length * 4))
      ensureSpace(rowHeight + 2)
      wrapped.forEach((item, index) => {
        const x = margin + index * (cellWidth + gap)
        pdf.setDrawColor(...line)
        pdf.setFillColor(255, 255, 255)
        pdf.roundedRect(x, y, cellWidth, rowHeight, 1, 1, 'FD')
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(7)
        pdf.setTextColor(...muted)
        pdf.text(item.label.toUpperCase(), x + 4, y + 5)
        pdf.setFont('helvetica', 'bold')
        pdf.setFontSize(9)
        pdf.setTextColor(...ink)
        pdf.text(item.lines, x + 4, y + 10)
      })
      y += rowHeight + 3
    }
  }

  pdf.setProperties({ title: `Admin Student Record — ${data.profile.fullName}`, subject: 'Confidential student assessment record' })
  pageHeader()
  y = 34
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(18)
  pdf.setTextColor(...ink)
  pdf.text('Student profile', margin, y + 7)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(8)
  pdf.setTextColor(...muted)
  pdf.text(`Generated ${new Date().toLocaleString()}`, pageWidth - margin, y + 7, { align: 'right' })
  y += 15

  addSection('Personal details')
  addGrid([
    { label: 'Full name', value: data.profile.fullName },
    { label: 'Mobile number', value: data.profile.fullPhone || `${data.profile.countryCode} ${data.profile.phone}`.trim() },
    { label: 'Email address', value: data.profile.email },
    { label: 'School / college', value: data.profile.institution },
  ])

  addSection('Education & interests')
  addGrid([
    { label: 'Education level', value: data.profile.level },
    { label: 'Stream', value: data.profile.stream },
    { label: 'Subject combination', value: data.profile.subject },
    { label: 'Degree', value: data.profile.degree },
    { label: 'Specialisation', value: data.profile.specialisation },
    { label: 'Areas of interest', value: data.profile.exploreFields.join(', ') },
  ])

  addSection('Pathway & follow-up')
  const recommendation = record.ranked[0]
  addGrid([
    { label: 'Top suggested pathway', value: recommendation ? recommendation.name : 'Not available yet' },
    { label: 'Interest alignment estimate', value: recommendation && record.exploredCount ? `${recommendation.match}%` : 'Not enough answers yet' },
    { label: 'Selected programmes', value: data.selected.map((id) => programmes.find((item) => item.id === id)?.name || id).join(', ') },
    { label: 'Student tracker', value: studentTrackerStatusLabels[data.trackerStatus] || studentTrackerStatusLabels.not_tracked },
    { label: 'Assessment status', value: data.completed ? 'Completed' : 'In progress' },
    { label: 'Assessment started', value: data.createdAt ? new Date(data.createdAt).toLocaleString() : 'Not available' },
  ])
  if (recommendation) {
    addGrid([
      { label: 'Top interest area', value: recommendation.topArea },
      { label: 'Possible career directions', value: recommendation.careers.join(', ') },
      { label: 'Eligibility to verify', value: recommendation.eligibility },
    ])
  }

  addSection(`Assessment responses (${Object.keys(data.answers).length})`)
  const answerEntries = Object.entries(data.answers)
  if (answerEntries.length === 0) {
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9)
    pdf.setTextColor(...muted)
    pdf.text('No responses have been recorded yet.', margin, y)
    y += 7
  }
  for (const [questionId, answer] of answerEntries) {
    const question = questions.get(questionId)
    const questionText = question?.text || questionId.replace(/[_-]/g, ' ')
    let response = String(answer)
    if (question?.kind === 'choice' && question.options && typeof answer === 'number') {
      response = question.options[answer]?.label || response
    } else if (question?.kind === 'scale' && typeof answer === 'number') {
      response = `${answer} / 5`
    }
    const questionLines = pdf.splitTextToSize(questionText, contentWidth - 8) as string[]
    const responseLines = pdf.splitTextToSize(`Response: ${response}`, contentWidth - 8) as string[]
    const rowHeight = questionLines.length * 4 + responseLines.length * 4 + 8
    ensureSpace(rowHeight)
    pdf.setDrawColor(...line)
    pdf.line(margin, y, pageWidth - margin, y)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(...ink)
    pdf.text(questionLines, margin + 2, y + 4)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.setTextColor(...forest)
    pdf.text(responseLines, margin + 2, y + 4 + questionLines.length * 4)
    y += rowHeight
  }

  const pageCount = pdf.getNumberOfPages()
  for (let page = 1; page <= pageCount; page++) {
    pdf.setPage(page)
    pdf.setDrawColor(...line)
    pdf.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7)
    pdf.setTextColor(...muted)
    pdf.text('Admin-only student record · verify admissions details with the institution', margin, pageHeight - 7)
    pdf.text(`${page} / ${pageCount}`, pageWidth - margin, pageHeight - 7, { align: 'right' })
  }

  return pdf.output('blob')
}
