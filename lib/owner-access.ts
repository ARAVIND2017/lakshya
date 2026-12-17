import 'server-only'
import type { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/server'

export function ownerEmailsConfigured() {
  return (process.env.OWNER_EMAILS || '').split(',').some((email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
}

export function ownerLoginEmail() {
  return (process.env.OWNER_EMAILS || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .find((email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || null
}

export function isOwnerEmail(email: string | undefined) {
  if (!email) return false
  const allowed = new Set(
    (process.env.OWNER_EMAILS || '')
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .filter((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)),
  )
  return allowed.has(email.trim().toLowerCase())
}

export async function getOwnerAccess(): Promise<{
  configured: boolean
  authorized: boolean
  user: User | null
}> {
  if (!ownerEmailsConfigured()) return { configured: false, authorized: false, user: null }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  const user = error ? null : data.user
  return { configured: true, authorized: isOwnerEmail(user?.email), user }
}
