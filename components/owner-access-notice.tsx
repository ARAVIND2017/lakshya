'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function OwnerAccessNotice({ mode }: { mode: 'configuration' | 'unauthorized' }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [signedOut, setSignedOut] = useState(false)

  async function signOut() {
    setBusy(true)
    await createClient().auth.signOut()
    setSignedOut(true)
    router.replace('/admin/sign-in')
    router.refresh()
  }

  return (
    <main className="owner-auth-page">
      <a className="owner-wordmark" href="/" aria-label="Find Your Lakshya home"><span>FL</span> FIND YOUR LAKSHYA</a>
      <section className="owner-auth-card" aria-labelledby="owner-notice-title">
        <p className="owner-kicker">PRIVATE ADMIN ACCESS</p>
        <h1 id="owner-notice-title">{mode === 'configuration' ? 'Access is not configured.' : 'This account is not authorized.'}</h1>
        <p className="owner-auth-copy">{mode === 'configuration' ? 'The admin account allowlist is missing or invalid. Student records remain protected until it is configured.' : 'This signed-in account is not included in the owner allowlist, so no student records were loaded.'}</p>
        {mode === 'unauthorized' && !signedOut && <button className="owner-primary-button" type="button" disabled={busy} onClick={signOut}>{busy ? 'Signing out…' : 'Sign out'}</button>}
        {mode === 'configuration' && <a className="owner-secondary-link" href="/">Return to the career explorer</a>}
      </section>
    </main>
  )
}
