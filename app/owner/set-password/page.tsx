import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import OwnerSetPassword from '@/components/owner-set-password'
import OwnerAccessNotice from '@/components/owner-access-notice'
import { getOwnerAccess } from '@/lib/owner-access'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Set owner password | Find Your Lakshya',
  robots: { index: false, follow: false },
}

export default async function OwnerSetPasswordPage() {
  const access = await getOwnerAccess()
  if (!access.configured) return <OwnerAccessNotice mode="configuration" />
  if (!access.user) redirect('/owner/sign-in')
  if (!access.authorized) return <OwnerAccessNotice mode="unauthorized" />
  return <OwnerSetPassword />
}
