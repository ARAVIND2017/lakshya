import { createHmac } from 'node:crypto'
import { createAdminClient } from '@/lib/supabase/admin'

export type RateLimitBucket = 'assessment_create' | 'assessment_update' | 'owner_invite' | 'admin_login'

export type SavedProfile = {
  fullName: string
  email: string
  countryCode: string
  phone: string
  institution: string
  level: string
  stream: string
  subject: string
  degree: string
  specialisation: string
  exploreFields: string[]
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function isUuid(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value)
}

export async function readJsonBody(request: Request, maxBytes = 32_000): Promise<unknown | null> {
  const contentLength = Number(request.headers.get('content-length'))
  if (Number.isFinite(contentLength) && contentLength > maxBytes) return null

  try {
    const raw = await request.text()
    if (new TextEncoder().encode(raw).byteLength > maxBytes) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function normalizeProfile(value: unknown): SavedProfile | null {
  if (!isRecord(value)) return null

  const requiredText = (key: string, max: number) => {
    const item = value[key]
    return typeof item === 'string' && item.trim().length > 0 && item.trim().length <= max ? item.trim() : null
  }
  const optionalText = (key: string, max: number) => {
    const item = value[key]
    return typeof item === 'string' && item.trim().length <= max ? item.trim() : null
  }

  const fullName = requiredText('fullName', 120)
  const email = optionalText('email', 254)?.toLowerCase() ?? null
  const countryCode = requiredText('countryCode', 5)
  const phone = requiredText('phone', 32)
  const institution = requiredText('institution', 160)
  const level = requiredText('level', 80)
  const stream = requiredText('stream', 80)
  const subject = requiredText('subject', 120)
  const degree = optionalText('degree', 120)
  const specialisation = optionalText('specialisation', 120)
  const exploreFields = value.exploreFields === undefined ? [] : value.exploreFields

  if (!fullName || email === null || !countryCode || !phone || !institution || !level || !stream || !subject || degree === null || specialisation === null) return null
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null
  if (!['+91', '+1', '+44', '+61'].includes(countryCode) || phone.replace(/\D/g, '').length < 7 || phone.replace(/\D/g, '').length > 20) return null
  if (!Array.isArray(exploreFields) || exploreFields.length > 15) return null
  if (exploreFields.some((field) => typeof field !== 'string' || field.trim().length < 1 || field.trim().length > 100)) return null
  if (level === 'Undergraduate completed' && !degree) return null

  return {
    fullName,
    email: email || '',
    countryCode,
    phone,
    institution,
    level,
    stream,
    subject,
    degree,
    specialisation,
    exploreFields: exploreFields.map((field) => field.trim()),
  }
}

export function normalizeAnswers(value: unknown): Record<string, number | string> | null {
  if (!isRecord(value)) return null
  const entries = Object.entries(value)
  if (entries.length > 80) return null

  const answers: Record<string, number | string> = {}
  for (const [key, answer] of entries) {
    if (!/^[a-z0-9_-]{1,80}$/i.test(key)) return null
    if (typeof answer === 'number' && Number.isFinite(answer) && answer >= 0 && answer <= 5) answers[key] = answer
    else if (typeof answer === 'string' && answer.length <= 300) answers[key] = answer
    else return null
  }
  return answers
}

export function normalizeSelected(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length > 20) return null
  if (value.some((item) => typeof item !== 'string' || !/^[a-z0-9_-]{1,80}$/i.test(item))) return null
  return [...new Set(value)] as string[]
}

export async function isRateLimited(
  request: Request,
  bucket: RateLimitBucket,
  windowSeconds: number,
  limit: number,
  scope?: string,
) {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) throw new Error('Supabase server configuration is missing.')

  const ip = request.headers.get('x-real-ip')?.trim()
    || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || 'unknown'
  const keyMaterial = scope ? `${ip}:${scope}` : ip
  const keyHash = createHmac('sha256', serviceRoleKey).update(keyMaterial).digest('hex')
  const { data, error } = await createAdminClient().rpc('consume_lakshya_rate_limit', {
    p_bucket: bucket,
    p_key_hash: keyHash,
    p_window_seconds: windowSeconds,
    p_limit: limit,
  })

  if (error) throw new Error('Rate limit check failed.')
  return data !== true
}
