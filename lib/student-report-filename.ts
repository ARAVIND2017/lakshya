export function getStudentReportFilename(fullName: string): string {
  const safeName = fullName
    .normalize('NFKC')
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[. ]+$/g, '')
    .slice(0, 100)
    .replace(/_+$/g, '')

  return `Find_My_Lakshya_${safeName || 'Student'}.pdf`
}
