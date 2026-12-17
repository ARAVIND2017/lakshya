import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import OwnerOverview from '@/components/owner-overview'
import OwnerAccessNotice from '@/components/owner-access-notice'
import { getOwnerAccess } from '@/lib/owner-access'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Admin overview | Find Your Lakshya',
  description: 'Private student overview for Find Your Lakshya administrators.',
  robots: { index: false, follow: false },
}

export default async function AdminOverviewPage() {
  const access = await getOwnerAccess()
  if (!access.configured) return <OwnerAccessNotice mode="configuration" />
  if (!access.user) redirect('/admin/sign-in')
  if (!access.authorized) return <OwnerAccessNotice mode="unauthorized" />
  return <OwnerOverview ownerEmail="Admin" />
}
