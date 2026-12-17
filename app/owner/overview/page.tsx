import { redirect } from 'next/navigation'

export default function LegacyOwnerOverviewPage() {
  redirect('/admin/overview')
}
