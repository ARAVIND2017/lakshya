'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, LockKeyhole } from 'lucide-react'

export default function OwnerSignIn() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setMessage('')

    try {
      const response = await fetch('/api/admin/sign-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      })
      if (!response.ok) {
        const result = await response.json().catch(() => null)
        setMessage(result?.error || 'Unable to sign in. Try again.')
        setBusy(false)
        return
      }
      router.replace('/admin/overview')
      router.refresh()
    } catch {
      setMessage('Sign-in is temporarily unavailable. Try again.')
      setBusy(false)
    }
  }

  return (
    <main className="owner-auth-page">
      <a className="owner-wordmark" href="/" aria-label="Find Your Lakshya home"><span>FL</span> FIND YOUR LAKSHYA</a>
      <section className="owner-auth-card" aria-labelledby="admin-auth-title">
        <div className="owner-auth-icon"><LockKeyhole size={21} aria-hidden="true" /></div>
        <p className="owner-kicker">ADMIN ACCESS</p>
        <h1 id="admin-auth-title">Sign in to the dashboard.</h1>
        <p className="owner-auth-copy">Use your admin username and Supabase account password to view student records.</p>
        <form className="owner-auth-form" onSubmit={submit}>
          <label htmlFor="admin-username">Email address</label>
          <input id="admin-username" type="email" autoComplete="username" required maxLength={254} value={username} onChange={(event) => setUsername(event.target.value)} />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" required maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} />
          {message && <p className="owner-form-message" role="alert">{message}</p>}
          <button className="owner-primary-button" type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
            {!busy && <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </form>
        <p className="owner-auth-footnote">Student records are available only to the authenticated, server-allowlisted admin account.</p>
      </section>
    </main>
  )
}
