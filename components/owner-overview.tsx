'use client'

import { FormEvent, useState } from 'react'
import useSWR from 'swr'
import { Download, FileDown, LogOut, RefreshCw, Search, Users } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { programmes } from '@/lib/lakshya-engine'
import { createClient } from '@/lib/supabase/client'
import type { OwnerStudent } from '@/lib/owner-students'
import { studentTrackerStatusLabels, studentTrackerStatuses, type StudentTrackerStatus } from '@/lib/student-tracker'
import { createAdminStudentPdf, type AdminStudentReportData } from '@/lib/admin-student-pdf'
import { getStudentReportFilename } from '@/lib/student-report-filename'

type OverviewResponse = {
  students: OwnerStudent[]
  total: number
  page: number
  pageSize: number
  pages: number
  branches: { id: string; name: string; total: number; completed: number }[]
  analyticsLimited: boolean
  trackerCounts: Record<StudentTrackerStatus, number>
}
const fetcher = async (url: string): Promise<OverviewResponse> => {
  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) throw new Error(response.status === 401 || response.status === 403 ? 'Your owner session is no longer authorized.' : 'Student records could not be loaded.')
  return response.json()
}

export default function OwnerOverview({ ownerEmail }: { ownerEmail: string }) {
  const router = useRouter()
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [programme, setProgramme] = useState('')
  const [branch, setBranch] = useState('')
  const [tracker, setTracker] = useState<StudentTrackerStatus | ''>('')
  const [page, setPage] = useState(1)
  const [notice, setNotice] = useState('')
  const [exporting, setExporting] = useState(false)
  const [updatingStudent, setUpdatingStudent] = useState('')
  const [downloadingReportId, setDownloadingReportId] = useState('')
  const key = `/api/owner/students?page=${page}&q=${encodeURIComponent(search)}&programme=${encodeURIComponent(programme)}&branch=${encodeURIComponent(branch)}&tracker=${encodeURIComponent(tracker)}`
  const { data, error, isLoading, mutate } = useSWR<OverviewResponse>(key, fetcher)

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearch(searchInput.trim())
    setPage(1)
  }

  async function updateTracker(studentId: string, status: StudentTrackerStatus) {
    setUpdatingStudent(studentId)
    setNotice('')
    try {
      const response = await fetch(`/api/owner/students/${encodeURIComponent(studentId)}/tracker`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { error?: string } | null
        throw new Error(payload?.error || 'Student tracker status could not be updated.')
      }
      await mutate()
      setNotice('Student tracker status updated.')
    } catch (updateError) {
      setNotice(updateError instanceof Error ? updateError.message : 'Student tracker status could not be updated.')
    } finally {
      setUpdatingStudent('')
    }
  }

  async function downloadStudentReport(studentId: string) {
    setDownloadingReportId(studentId)
    setNotice('')
    try {
      const response = await fetch(`/api/owner/students/${encodeURIComponent(studentId)}/report`, { cache: 'no-store' })
      const payload = await response.json().catch(() => null) as (AdminStudentReportData & { error?: string }) | null
      if (!response.ok || !payload?.profile || !payload.answers || !payload.selected) {
        throw new Error(payload?.error || 'The student report could not be downloaded.')
      }
      const blob = await createAdminStudentPdf(payload)
      const objectUrl = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = objectUrl
      anchor.download = getStudentReportFilename(payload.profile.fullName)
      document.body.append(anchor)
      anchor.click()
      anchor.remove()
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
    } catch (downloadError) {
      setNotice(downloadError instanceof Error ? downloadError.message : 'The student report could not be downloaded.')
    } finally {
      setDownloadingReportId('')
    }
  }

  async function downloadExcel() {
    setExporting(true)
    setNotice('')
    try {
      const params = new URLSearchParams({ export: 'json', q: search, programme, branch, tracker })
      const response = await fetch(`/api/owner/students?${params.toString()}`, { cache: 'no-store' })
      if (!response.ok) throw new Error('The student report could not be downloaded.')
      const { students, hasMore } = await response.json() as { students: OwnerStudent[]; hasMore: boolean }
      const escape = (value: string | number) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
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
      const table = `<table><thead><tr>${headers.map((header) => `<th>${escape(header)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((value) => `<td>${escape(value)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      const blob = new Blob([`<html><head><meta charset="UTF-8"></head><body>${table}</body></html>`], { type: 'application/vnd.ms-excel;charset=utf-8' })
      const objectUrl = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = objectUrl
      anchor.download = 'find-your-lakshya-students.xls'
      document.body.append(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(objectUrl)
      setNotice(hasMore
        ? `Downloaded the first 10,000 matching records. Refine the filters to export another set.`
        : 'Student Excel downloaded.')
    } catch (downloadError) {
      setNotice(downloadError instanceof Error ? downloadError.message : 'The student report could not be downloaded.')
    } finally {
      setExporting(false)
    }
  }

  async function downloadPdf() {
    setExporting(true)
    setNotice('')
    try {
      const params = new URLSearchParams({ export: 'json', q: search, programme, branch, tracker })
      const response = await fetch(`/api/owner/students?${params.toString()}`, { cache: 'no-store' })
      if (!response.ok) throw new Error('The student report could not be downloaded.')
      const { students, hasMore } = await response.json() as { students: OwnerStudent[]; hasMore: boolean }
      const { jsPDF } = await import('jspdf')
      const pdf = new jsPDF({ format: 'a4', unit: 'mm' })
      const left = 14
      const width = pdf.internal.pageSize.getWidth() - left * 2
      let y = 17
      pdf.setFont('helvetica', 'bold')
      pdf.setFontSize(16)
      pdf.text('Find Your Lakshya — Student Report', left, y)
      y += 9
      pdf.setFont('helvetica', 'normal')
      pdf.setFontSize(9)
      pdf.text(`Generated ${new Date().toLocaleString()} · ${students.length} records${hasMore ? ' (first 10,000)' : ''}`, left, y)
      y += 9

      for (const [index, student] of students.entries()) {
        const details = [
          `${index + 1}. ${student.name}`,
          `Email: ${student.email || 'Not provided'}  |  Phone: ${student.phone || 'Not provided'}`,
          `Institution: ${student.institution || 'Not provided'}  |  Education: ${[student.level, student.stream, student.subject].filter(Boolean).join(' · ') || 'Not provided'}`,
          `Selected pathways: ${student.selectedPathways.map((pathway) => `${pathway.name}${pathway.match === null ? '' : ` (${pathway.match}%)`}`).join(', ') || 'None'}`,
          `Top alignment: ${student.recommendation ? `${student.recommendation.name} (${student.recommendation.match}%)` : 'Not available'}  |  Status: ${student.completed ? 'Completed' : 'In progress'}`,
          `Student tracker: ${studentTrackerStatusLabels[student.trackerStatus]}`,
          `Created: ${student.createdAt ? new Date(student.createdAt).toLocaleDateString() : 'Not available'}`,
        ]
        const lines = details.flatMap((detail) => pdf.splitTextToSize(detail, width))
        const blockHeight = lines.length * 4.5 + 4
        if (y + blockHeight > pdf.internal.pageSize.getHeight() - 14) {
          pdf.addPage()
          y = 16
        }
        pdf.setFont('helvetica', 'bold')
        pdf.setFontSize(9)
        pdf.text(lines[0], left, y)
        y += 4.5
        pdf.setFont('helvetica', 'normal')
        for (const line of lines.slice(1)) {
          pdf.text(line, left, y)
          y += 4.5
        }
        y += 4
      }

      pdf.save('find-your-lakshya-students.pdf')
      setNotice(hasMore
        ? 'Downloaded the first 10,000 matching records. Refine the filters to export another set.'
        : 'Student PDF downloaded.')
    } catch (downloadError) {
      setNotice(downloadError instanceof Error ? downloadError.message : 'The student report could not be downloaded.')
    } finally {
      setExporting(false)
    }
  }

  async function signOut() {
    await createClient().auth.signOut()
    router.replace('/admin/sign-in')
    router.refresh()
  }

  return (
    <main className="owner-page">
      <header className="owner-header">
        <a className="owner-wordmark" href="/" aria-label="Find Your Lakshya home"><span>FL</span> FIND YOUR LAKSHYA</a>
        <div className="owner-header-user"><span>{ownerEmail}</span><button className="owner-logout" type="button" onClick={signOut}><LogOut size={15} aria-hidden="true" /> Sign out</button></div>
      </header>
      <section className="owner-content">
        <div className="owner-title-row">
          <div><p className="owner-kicker">STUDENT RELATIONSHIPS</p><h1>Student overview</h1><p className="owner-intro">Review each student&apos;s selected pathways and answer-alignment signal, then reach out with a useful next step.</p></div>
          <div className="owner-export-actions">
            <button className="owner-download-button" type="button" onClick={downloadPdf} disabled={exporting}><FileDown size={16} aria-hidden="true" />{exporting ? 'Preparing PDF…' : 'Download student PDF'}</button>
            <button className="owner-download-button owner-download-secondary" type="button" onClick={downloadExcel} disabled={exporting}><Download size={16} aria-hidden="true" />Download Excel</button>
          </div>
        </div>
        <div className="owner-summary-row">
          <div className="owner-summary-card"><span><Users size={17} aria-hidden="true" /> Matching students</span><strong>{data?.total ?? '—'}</strong><small>Based on current filters</small></div>
          <div className="owner-summary-card"><span>Page</span><strong>{data ? `${data.page} / ${data.pages}` : '—'}</strong><small>50 records per page</small></div>
          <div className="owner-summary-note"><strong>How to use these scores</strong><p>They are broad interest-alignment estimates from draft questions, not validated aptitude, admission or job-success predictions.</p></div>
        </div>
        <section className="owner-analytics" aria-labelledby="branch-analytics-title">
          <div className="owner-analytics-heading">
            <div><p className="owner-kicker">OUTREACH PLANNING</p><h2 id="branch-analytics-title">Suggested branches</h2><p>Counts show each student&apos;s top answer-alignment suggestion. Select a branch to find students to contact.</p></div>
            {branch && <button className="owner-filter-button" type="button" onClick={() => { setBranch(''); setPage(1) }}>Show all students</button>}
          </div>
          {data?.branches.length ? (
            <div className="owner-branch-chart" role="list" aria-label="Students by suggested branch">
              {data.branches.map((item) => {
                const max = Math.max(...data.branches.map((entry) => entry.total))
                const selectedBranch = branch === item.id
                return <button className={`owner-branch-row ${selectedBranch ? 'is-selected' : ''}`} type="button" role="listitem" key={item.id} aria-pressed={selectedBranch} aria-label={`${item.name}: ${item.total} students, ${item.completed} completed. ${selectedBranch ? 'Showing these students' : 'View these students'}`} onClick={() => { setBranch(selectedBranch ? '' : item.id); setPage(1) }}>
                  <span className="owner-branch-label">{item.name}</span>
                  <span className="owner-branch-track"><span style={{ width: `${Math.max(4, item.total / max * 100)}%` }} /></span>
                  <span className="owner-branch-count"><b>{item.total}</b><small>{item.completed} completed</small></span>
                  <span className="owner-branch-action">{selectedBranch ? 'Selected' : 'View students'}</span>
                </button>
              })}
            </div>
          ) : <p className="owner-empty">{isLoading ? 'Loading branch suggestions…' : 'No answer-based branch suggestions are available for these filters yet.'}</p>}
          {data?.analyticsLimited && <p className="owner-analytics-note">Branch analytics include the latest 10,000 matching assessment records.</p>}
          <div className="owner-admission-note"><strong>Suggested follow-up</strong><span>Use the contact links below to discuss the student&apos;s suggested branch, confirm current eligibility and deadlines with admissions, and record the next step in your normal admissions process.</span></div>
        </section>
        <section className="owner-tracker-panel" aria-labelledby="student-tracker-title">
          <div className="owner-analytics-heading">
            <div><p className="owner-kicker">ADMISSIONS FOLLOW-UP</p><h2 id="student-tracker-title">Student tracker</h2><p>Set each student&apos;s current interest or counselling status. Select a status to filter the records and downloads.</p></div>
            {tracker && <button className="owner-filter-button" type="button" onClick={() => { setTracker(''); setPage(1) }}>Show all statuses</button>}
          </div>
          <div className="owner-tracker-summary">
            {studentTrackerStatuses.map((status) => {
              const selectedStatus = tracker === status
              return <button className={`owner-tracker-card ${selectedStatus ? 'is-selected' : ''}`} type="button" key={status} aria-pressed={selectedStatus} onClick={() => { setTracker(selectedStatus ? '' : status); setPage(1) }}>
                <span>{studentTrackerStatusLabels[status]}</span>
                <strong>{data?.trackerCounts?.[status] ?? '—'}</strong>
                <small>{selectedStatus ? 'Showing these students' : 'View matching records'}</small>
              </button>
            })}
          </div>
        </section>
        <form className="owner-filter-bar" onSubmit={applyFilters}>
          <label className="owner-search-field"><span className="sr-only">Search students by name or email</span><Search size={17} aria-hidden="true" /><input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Search name or email" maxLength={80} /></label>
          <label className="owner-programme-field"><span className="sr-only">Filter by selected pathway</span><select value={programme} onChange={(event) => { setProgramme(event.target.value); setPage(1) }}><option value="">All selected pathways</option>{programmes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <button className="owner-filter-button" type="submit">Search</button>
          <button className="owner-refresh-button" type="button" onClick={() => mutate()} aria-label="Refresh student list"><RefreshCw size={16} aria-hidden="true" /></button>
        </form>
        {notice && <p className="owner-notice" role="status">{notice}</p>}
        {error && <p className="owner-error" role="alert">{error.message}</p>}
        <section className="owner-table-wrap" aria-label="Student assessment records">
          <div className="owner-table-caption"><strong>Student records</strong><span>{data ? `${data.students.length} shown of ${data.total}` : 'Loading records'}</span></div>
          {isLoading && !data ? <p className="owner-empty">Loading student records…</p> : data?.students.length ? (
            <div className="owner-table-scroll" tabIndex={0} aria-label="Scrollable student list"><table className="owner-table"><thead><tr><th scope="col">Student</th><th scope="col">Education</th><th scope="col">Selected pathways</th><th scope="col">Top answer match</th><th scope="col">Assessment</th><th scope="col">Student tracker</th><th scope="col">Contact &amp; report</th></tr></thead>
              <tbody>{data.students.map((student) => {
                const suggestedBranch = student.recommendation?.name || 'a pathway suggested by your answers'
                const bitmMessage = [
                  `Hello ${student.name},`,
                  '',
                  'We are reaching out from Ballari Institute of Technology and Management (BITM).',
                  `Based on your responses, your top suggested pathway is: ${suggestedBranch}.`,
                  '',
                  'Explore BITM programmes:',
                  'https://www.bitm.edu.in/programs',
                  '',
                  'Explore campus facilities and life at BITM:',
                  'https://www.bitm.edu.in/lifebitm/campus-facilities#',
                  '',
                  'Our admissions team can help you check eligibility, admission steps, and important dates. Reply to this message if you would like to know more.',
                  '',
                  'Regards,',
                  'BITM Admissions Team',
                ].join('\n')
                const kuMessage = [
                  `Hello ${student.name},`,
                  '',
                  'We are reaching out from Kishkinda University (KU).',
                  `Based on your responses, your top suggested pathway is: ${suggestedBranch}.`,
                  '',
                  'Explore KU undergraduate programmes:',
                  'https://www.kishkindauniversity.edu.in/program/undergraduate',
                  '',
                  'Explore research at Kishkinda University:',
                  'https://www.kishkindauniversity.edu.in/research/research-overview#',
                  '',
                  'Our admissions team can help you check eligibility, admission steps, and important dates. Reply to this message if you would like to know more.',
                  '',
                  'Regards,',
                  'Kishkinda University Admissions Team',
                ].join('\n')
                const bitmWhatsappHref = student.phone ? `https://wa.me/${student.phone}?text=${encodeURIComponent(bitmMessage)}` : ''
                const kuWhatsappHref = student.phone ? `https://wa.me/${student.phone}?text=${encodeURIComponent(kuMessage)}` : ''
                return <tr key={student.id}>
                  <td><strong>{student.name}</strong><small>{student.email || 'No email provided'}</small><small>{student.institution || 'Institution not provided'}</small></td>
                  <td><strong>{student.level || '—'}</strong><small>{[student.stream, student.subject].filter(Boolean).join(' · ') || '—'}</small></td>
                  <td><div className="owner-pathway-chips">{student.selectedPathways.length ? student.selectedPathways.map((pathway) => <span key={pathway.id}>{pathway.name}<b>{pathway.match === null ? '—' : `${pathway.match}%`}</b></span>) : <small>No pathway recorded</small>}</div></td>
                  <td>{student.recommendation ? <><strong>{student.recommendation.name}</strong><small>{student.recommendation.match}% estimate · {student.recommendation.topArea}</small></> : <span className="owner-muted">Answer more questions</span>}</td>
                  <td><span className={`owner-status ${student.completed ? 'is-complete' : ''}`}>{student.completed ? 'Completed' : 'In progress'}</span><small>{student.createdAt ? new Date(student.createdAt).toLocaleDateString() : ''}</small></td>
                  <td><label className="owner-tracker-select-label"><span className="sr-only">Tracker status for {student.name}</span><select className="owner-tracker-select" value={student.trackerStatus} disabled={updatingStudent === student.id} onChange={(event) => void updateTracker(student.id, event.target.value as StudentTrackerStatus)}>{studentTrackerStatuses.map((status) => <option key={status} value={status}>{studentTrackerStatusLabels[status]}</option>)}</select></label></td>
                  <td><div className="owner-contact-links">
                    <button className="owner-student-report-link" type="button" onClick={() => void downloadStudentReport(student.id)} disabled={downloadingReportId === student.id}>{downloadingReportId === student.id ? 'Preparing report…' : 'Download admin PDF'}</button>
                    <strong className="owner-whatsapp-label">WhatsApp student</strong>
                    {bitmWhatsappHref && <a href={bitmWhatsappHref} target="_blank" rel="noopener noreferrer">BITM Admin</a>}
                    {kuWhatsappHref && <a href={kuWhatsappHref} target="_blank" rel="noopener noreferrer">KU Admin</a>}
                    {student.email && <a href={`mailto:${encodeURIComponent(student.email).replace(/%40/gi, '@')}`}>Email</a>}
                    {!student.phone && !student.email && <span className="owner-muted">No contact number on file</span>}
                  </div></td>
                </tr>
              })}</tbody></table></div>
          ) : <p className="owner-empty">No student records match these filters.</p>}
        </section>
        <nav className="owner-pagination" aria-label="Student list pages"><button type="button" className="owner-filter-button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={!data || data.page <= 1}>Previous</button><span>{data ? `Page ${data.page} of ${data.pages}` : '—'}</span><button type="button" className="owner-filter-button" onClick={() => setPage((current) => Math.min(data?.pages || 1, current + 1))} disabled={!data || data.page >= data.pages}>Next</button></nav>
      </section>
    </main>
  )
}
