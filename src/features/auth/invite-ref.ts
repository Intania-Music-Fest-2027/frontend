/*
 * Invite links look like {FRONTEND_URL}/web/register?ref=CODE (built by the backend).
 * The invitee still has to sign in with Google before /register, so the code is kept in a cookie
 * on the frontend domain until sign-up, then sent as inviterCode.
 */

import { env } from '@/lib/env'

export const INVITE_REF_COOKIE = 'imf_invite_ref'
export const INVITE_REF_MAX_AGE = 60 * 60 // 1 hour: enough to sign in and fill the form

// Same rule as the backend (invite.NormalizeCode): 6 letters or digits, case-insensitive.
const INVITE_CODE_PATTERN = /^[0-9A-Z]{6}$/

export function isInviteCode(value: string): boolean {
  return INVITE_CODE_PATTERN.test(value.trim().toUpperCase())
}

/** Trimmed and upper-cased code, or null when it is not a valid invite code. */
export function normalizeInviteCode(raw: string | null | undefined): string | null {
  if (!raw || !isInviteCode(raw)) return null
  return raw.trim().toUpperCase()
}

/** The code saved from an invite link, or '' when there is none. Client only. */
export function readInviteRef(): string {
  if (typeof document === 'undefined') return ''
  const entry = document.cookie.split('; ').find((c) => c.startsWith(`${INVITE_REF_COOKIE}=`))
  return normalizeInviteCode(entry?.split('=')[1]) ?? ''
}

export function clearInviteRef(): void {
  document.cookie = `${INVITE_REF_COOKIE}=; path=/; max-age=0`
}

/** The link a member shares to invite friends, in the same form the backend builds. */
export function getInviteLink(code: string): string {
  return `${env.NEXT_PUBLIC_APP_URL}/web/register?ref=${encodeURIComponent(code)}`
}
