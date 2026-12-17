import { redirect } from 'next/navigation'

export default function LegacyOwnerSignInPage() {
  redirect('/admin/sign-in')
}
