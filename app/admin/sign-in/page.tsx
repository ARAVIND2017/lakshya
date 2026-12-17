import type { Metadata } from 'next'
import OwnerSignIn from '@/components/owner-sign-in'

export const metadata: Metadata = {
  title: 'Admin sign in | Find Your Lakshya',
  description: 'Secure sign in for the Find Your Lakshya student dashboard.',
  robots: { index: false, follow: false },
}

export default function AdminSignInPage() {
  return <OwnerSignIn />
}
