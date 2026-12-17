'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { KeyRound } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function OwnerSetPassword() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (password.length < 12) {
      setMessage('Choose a password with at least 12 characters.')
      return
    }
    if (password !== confirmPassword) {
      setMessage('The passwords do not match.')
      return
    }
    setBusy(true)
    setMessage('')
    const { error } = await createClient().auth.updateUser({ password })
    if (error) {
      setMessage(error.message.toLowerCase().includes('weak password')
        ? 'Choose a stronger password and try again.'
        : 'The password could not be saved. Request a new setup link and try again.')
      setBusy(false)
      return
    }
    router.replace('/admin/overview')
    router.refresh()
  }

  return (
    <main className="owner-auth-page">
      <a className="owner-wordmark" href="/" aria-label="Find Your Lakshya home"><span>FL</span> FIND YOUR LAKSHYA</a>
      <section className="owner-auth-card" aria-labelledby="owner-password-title">
        <div className="owner-auth-icon"><KeyRound size={21} aria-hidden="true" /></div>
        <p className="owner-kicker">OWNER ACCOUNT SETUP</p>
        <h1 id="owner-password-title">Choose a password.</h1>
        <p className="owner-auth-copy">Create a private password for this allowlisted owner account. Use at least 12 characters.</p>
        <form className="owner-auth-form" onSubmit={submit}>
          <label htmlFor="owner-new-password">New password</label>
          <input id="owner-new-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={password} onChange={(event) => setPassword(event.target.value)} />
          <label htmlFor="owner-confirm-password">Confirm password</label>
          <input id="owner-confirm-password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
          {message && <p className="owner-form-message" role="alert">{message}</p>}
          <button className="owner-primary-button" type="submit" disabled={busy}>{busy ? 'Saving password…' : 'Save password'}</button>
        </form>
      </section>
    </main>
  )
}
