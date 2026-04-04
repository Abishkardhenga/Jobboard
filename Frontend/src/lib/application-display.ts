import type { Application, Job, User } from '@/types/api'

/** Backend uses `applicant_id`; older UI mistakenly used `user_id`. */
export function getApplicantFromApplication(
  application: Application | Record<string, unknown>
): User | null {
  const a = application as Record<string, unknown>
  const raw = a.applicant_id ?? a.user_id
  if (raw && typeof raw === 'object') return raw as User
  return null
}

export function getApplicantName(application: Application | Record<string, unknown>): string {
  const u = getApplicantFromApplication(application)
  const name = u?.name?.trim()
  return name || 'Unknown Applicant'
}

export function getApplicantEmail(application: Application | Record<string, unknown>): string {
  const u = getApplicantFromApplication(application)
  const email = u?.email?.trim()
  return email || 'N/A'
}

export function getJobFromApplication(
  application: Application | Record<string, unknown>
): Job | null {
  const a = application as Record<string, unknown>
  const raw = a.job_id
  if (raw && typeof raw === 'object') return raw as Job
  return null
}

/** Prefer job title when `job_id` is populated; otherwise short id fallback. */
export function getJobTitle(application: Application | Record<string, unknown>): string {
  const j = getJobFromApplication(application)
  if (j?.title?.trim()) return j.title.trim()
  const a = application as Record<string, unknown>
  const jid = a.job_id
  if (typeof jid === 'string' && jid.length > 0) {
    return `Job (${jid.slice(0, 8)}…)`
  }
  return 'Unknown Job'
}

export function getJobCompany(application: Application | Record<string, unknown>): string | undefined {
  return getJobFromApplication(application)?.company?.trim()
}

/**
 * Backend uses `apply_date`; Mongoose adds `createdAt`. UI sometimes used nonexistent `appliedAt`.
 */
export function getApplicationDisplayDate(
  application: Application | Record<string, unknown>
): Date | null {
  const a = application as Record<string, unknown>
  const raw =
    a.apply_date ?? a.applied_date ?? a.appliedAt ?? a.createdAt
  if (raw == null || raw === '') return null
  const d = new Date(raw as string)
  return Number.isNaN(d.getTime()) ? null : d
}

export function formatApplicationDate(
  application: Application | Record<string, unknown>,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = getApplicationDisplayDate(application)
  if (!d) return '—'
  return d.toLocaleDateString(undefined, options)
}

export function formatApplicationDateTime(
  application: Application | Record<string, unknown>
): string {
  const d = getApplicationDisplayDate(application)
  if (!d) return '—'
  return `${d.toLocaleDateString()} ${d.toLocaleTimeString()}`
}
