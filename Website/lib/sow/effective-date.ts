import type { SowMeta } from '@/lib/sow/types'

export function todayDisplayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Pinned contract date when present; otherwise today (or an explicit fallback). */
export function resolveSowEffectiveDate(
  meta: SowMeta,
  fallback?: string
): string {
  const pinned = meta.effectiveDate?.trim()
  if (pinned) return pinned
  return fallback?.trim() || todayDisplayDate()
}
