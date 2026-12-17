export type StudentTrackerStatus = 'interested_bitm' | 'interested_ku' | 'needs_counseling' | 'not_interested' | 'not_tracked'

export const studentTrackerStatusLabels: Record<StudentTrackerStatus, string> = {
  interested_bitm: 'Interested in BITM',
  interested_ku: 'Interested in KU',
  needs_counseling: 'Needs counselling',
  not_interested: 'Not interested',
  not_tracked: 'Not tracked',
}

export const studentTrackerStatuses = Object.keys(studentTrackerStatusLabels) as StudentTrackerStatus[]
