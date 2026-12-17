import { scoreAssessment } from '@/lib/lakshya-engine'

export type ExplorationReportProfile = {
  fullName: string
  level: string
  subject: string
  stream: string
  degree?: string
  exploreFields?: string[]
}

export type ExplorationReportData = {
  profile: ExplorationReportProfile
  answers: Record<string, number | string>
  selected: string[]
  recordId: string | null
}

const programmeReferences = [
  { label: 'Kishkinda University — Curriculum & syllabi', url: 'https://www.kishkindauniversity.edu.in/academics/curriculum-and-syllabi' },
  { label: 'BITM Autonomous College — Programmes', url: 'https://www.bitm.edu.in/programs' },
]

export async function createExplorationReportPdf({ profile, answers, selected, recordId }: ExplorationReportData): Promise<Blob> {
  const result = scoreAssessment(answers, selected, profile, recordId || [...selected].sort().join('|'))
  const recommendations = result.ranked.slice(0, 5).map((item) => {
    const insight = result.programmeInsights.find((entry) => entry.programmeId === item.id)
    const highestCount = insight ? Math.max(...insight.activities.map((activity) => activity.count)) : 0
    const leadingActivities = insight?.activities.filter((activity) => activity.count === highestCount && highestCount > 0) || []
    return {
      ...item,
      answeredCount: insight?.answeredCount || 0,
      activities: insight?.activities || [],
      preferenceCount: highestCount,
      confidence: insight ? 'Activity choices recorded' : 'No activity question set',
      reasons: [...item.reasons, ...leadingActivities.map((activity) => `You chose “${activity.label}” ${activity.count} of ${insight!.answeredCount} times.`)],
    }
  })

  const loadPdfImage = (source: string, opacity = 1) => new Promise<string>((resolve, reject) => {
    const image = new window.Image()
    image.crossOrigin = 'anonymous'
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = image.naturalWidth
      canvas.height = image.naturalHeight
      const context = canvas.getContext('2d')
      if (!context) { reject(new Error('Could not prepare report logo')); return }
      context.globalAlpha = opacity
      context.drawImage(image, 0, 0)
      resolve(canvas.toDataURL('image/png'))
    }
    image.onerror = () => reject(new Error('Could not load report logo'))
    image.src = source
  })

  const [appLogo, watermarkLogo, kishkindaLogo, bitmLogo] = await Promise.all([
    loadPdfImage('/report-lakshya.jpg'),
    loadPdfImage('/report-lakshya.jpg', 0.15),
    loadPdfImage('/kishkinda-footer.jpeg'),
    loadPdfImage('/bitm-footer.jpeg'),
  ])
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
  const margin = 44
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const contentWidth = pageWidth - margin * 2
  const forest = [40, 97, 78] as const
  const ink = [24, 49, 39] as const
  const muted = [91, 107, 97] as const
  const paper = [244, 245, 239] as const
  const lime = [217, 234, 135] as const
  let y = 0

  const addFittedPdfImage = (data: string, x: number, imageY: number, maxWidth: number, maxHeight: number) => {
    const dimensions = pdf.getImageProperties(data)
    const scale = Math.min(maxWidth / dimensions.width, maxHeight / dimensions.height)
    const width = dimensions.width * scale
    const height = dimensions.height * scale
    pdf.addImage(data, 'PNG', x + (maxWidth - width) / 2, imageY + (maxHeight - height) / 2, width, height)
  }
  pdf.setProperties({ title: `Find Your Lakshya Report — ${profile.fullName}`, subject: 'Career exploration report' })
  const pageHeader = () => {
    pdf.setFillColor(255, 255, 255)
    pdf.rect(0, 0, pageWidth, pageHeight, 'F')
    pdf.setFillColor(...forest)
    pdf.rect(0, 0, pageWidth, 8, 'F')
    addFittedPdfImage(appLogo, margin, 15, 145, 38)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(...muted)
    pdf.text('CAREER EXPLORATION REPORT', pageWidth - margin, 31, { align: 'right' })
    pdf.setDrawColor(218, 225, 217)
    pdf.line(margin, 54, pageWidth - margin, 54)
    y = 74
  }
  const drawParagraph = (text: string, x: number, width: number, fontSize: number, leading: number, color: readonly [number, number, number], bold = false) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal')
    pdf.setFontSize(fontSize)
    pdf.setTextColor(...color)
    const lines = pdf.splitTextToSize(text, width) as string[]
    for (const line of lines) {
      if (y + leading > pageHeight - 94) {
        pdf.addPage()
        pageHeader()
      }
      pdf.text(line, x, y)
      y += leading
    }
    return lines.length
  }
  const ensureSpace = (height: number) => {
    if (y + height > pageHeight - 94) {
      pdf.addPage()
      pageHeader()
    }
  }
  pageHeader()
  pdf.setFillColor(...paper)
  pdf.roundedRect(margin, y, contentWidth, 148, 10, 10, 'F')
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(23)
  pdf.setTextColor(...ink)
  pdf.text('Your next path, made clearer.', margin + 18, y + 32)
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(10)
  pdf.setTextColor(...muted)
  pdf.text(`Prepared for ${profile.fullName}`, margin + 18, y + 57)
  pdf.text(`${profile.level} · ${profile.subject}`, margin + 18, y + 75)
  pdf.text(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), margin + 18, y + 93)
  pdf.setFontSize(8)
  pdf.setTextColor(...ink)
  pdf.text(pdf.splitTextToSize('Disclaimer: This report reflects your stated interests only. It is not a validated aptitude assessment, an admission offer, or a guarantee of eligibility or outcomes. Confirm current requirements with each institution.', contentWidth - 36) as string[], margin + 18, y + 116)
  y += 168

  const firstPick = recommendations[0]
  if (firstPick) {
    ensureSpace(102)
    pdf.setFillColor(...forest)
    pdf.roundedRect(margin, y, contentWidth, 84, 10, 10, 'F')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(8)
    pdf.setTextColor(...lime)
    pdf.text('FIRST PATHWAY TO EXPLORE', margin + 16, y + 20)
    pdf.setFontSize(15)
    pdf.setTextColor(255, 255, 255)
    pdf.text(pdf.splitTextToSize(firstPick.name, contentWidth - 112)[0], margin + 16, y + 43)
    pdf.setFontSize(19)
    pdf.text(result.exploredCount ? `${firstPick.match}%` : '—', pageWidth - margin - 16, y + 43, { align: 'right' })
    pdf.setFontSize(7)
    pdf.setFont('helvetica', 'normal')
    pdf.text('ALIGNMENT', pageWidth - margin - 16, y + 60, { align: 'right' })
    y += 105
  }

  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(13)
  pdf.setTextColor(...ink)
  pdf.text('Your strongest pathways to explore', margin, y)
  y += 19
  drawParagraph('These are the highest-alignment programmes open to your selected subject combination. Answers drive the ranking; your chosen interest areas add only a small preference nudge.', margin, contentWidth, 9, 13, muted)
  y += 8

  recommendations.forEach((item, index) => {
    const cardHeight = 146
    ensureSpace(cardHeight + 10)
    pdf.setDrawColor(218, 225, 217)
    pdf.setFillColor(255, 255, 255)
    pdf.roundedRect(margin, y, contentWidth, cardHeight, 8, 8, 'FD')
    pdf.setFillColor(...lime)
    pdf.roundedRect(margin + 12, y + 13, 29, 24, 5, 5, 'F')
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(9)
    pdf.setTextColor(...ink)
    pdf.text(`${index + 1}`, margin + 26, y + 29, { align: 'center' })
    pdf.setFontSize(7)
    pdf.setTextColor(...forest)
    pdf.text(item.category.toUpperCase(), margin + 50, y + 21)
    pdf.setFontSize(12)
    pdf.setTextColor(...ink)
    pdf.text(pdf.splitTextToSize(item.name, contentWidth - 126)[0], margin + 50, y + 40)
    pdf.setFontSize(14)
    pdf.text(result.exploredCount ? `${item.match}%` : '—', pageWidth - margin - 14, y + 27, { align: 'right' })
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7)
    pdf.setTextColor(...muted)
    pdf.text('alignment estimate', pageWidth - margin - 14, y + 39, { align: 'right' })
    let cardY = y + 58
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(...muted)
    const detailLines = pdf.splitTextToSize(`Strongest related area: ${item.topArea}. Career directions to investigate: ${item.careers.join(', ')}.`, contentWidth - 28) as string[]
    for (const line of detailLines.slice(0, 2)) {
      pdf.text(line, margin + 14, cardY)
      cardY += 11
    }
    const activitySummary = item.activities.filter((activity) => activity.count > 0).sort((a, b) => b.count - a.count).slice(0, 2).map((activity) => `${activity.label} (${activity.count}/${item.answeredCount})`).join(' · ')
    if (activitySummary) {
      pdf.setTextColor(...ink)
      pdf.text(pdf.splitTextToSize(`You preferred: ${activitySummary}`, contentWidth - 28)[0], margin + 14, y + 101)
    }
    pdf.setTextColor(...muted)
    pdf.text(pdf.splitTextToSize(`Eligibility to verify: ${item.eligibility}`, contentWidth - 28)[0], margin + 14, y + 121)
    y += cardHeight + 10
  })

  ensureSpace(105)
  pdf.setFillColor(...paper)
  pdf.roundedRect(margin, y, contentWidth, 89, 8, 8, 'F')
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(9)
  pdf.setTextColor(...ink)
  pdf.text('HOW TO READ THE ALIGNMENT ESTIMATE', margin + 14, y + 19)
  y += 36
  drawParagraph('The estimate compares your answers across the pathway’s related interest areas. Each area blends mapped interest answers (70%) and scenario choices (30%); related-area values are averaged. Activity counts show your preferences within pathways you chose. This draft questionnaire is not a validated aptitude test, and these numbers do not predict admission, job performance or success.', margin + 14, contentWidth - 28, 8, 11, muted)
  y += 5
  drawParagraph('Use this shortlist to research subjects, costs and current eligibility. Discuss it with a trusted teacher, counsellor or family member before choosing a course.', margin, contentWidth, 8, 11, ink)
  y += 8
  ensureSpace(66)
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(9)
  pdf.setTextColor(...ink)
  pdf.text('PROGRAMME REFERENCE LINKS', margin, y)
  y += 16
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(8)
  for (const reference of programmeReferences) {
    pdf.setTextColor(...forest)
    pdf.textWithLink(reference.label, margin, y, { url: reference.url })
    y += 13
  }
  pdf.setTextColor(...muted)
  drawParagraph('Confirm current approvals, programme availability and admission requirements directly with each institution.', margin, contentWidth, 8, 11, muted)

  const pageCount = pdf.getNumberOfPages()
  for (let page = 1; page <= pageCount; page++) {
    pdf.setPage(page)
    addFittedPdfImage(watermarkLogo, pageWidth / 2 - 210, pageHeight / 2 - 68, 420, 136)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(...muted)
    pdf.text('Brought to you by', margin, pageHeight - 59)
    addFittedPdfImage(kishkindaLogo, margin + 82, pageHeight - 82, 38, 40)
    addFittedPdfImage(bitmLogo, margin + 126, pageHeight - 82, 94, 40)
    pdf.setDrawColor(218, 225, 217)
    pdf.line(margin, pageHeight - 40, pageWidth - margin, pageHeight - 40)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(...muted)
    pdf.text('Exploration guide · verify details with the institution', margin, pageHeight - 25)
    pdf.text(`${page} / ${pageCount}`, pageWidth - margin, pageHeight - 25, { align: 'right' })
  }
  return pdf.output('blob')
}
