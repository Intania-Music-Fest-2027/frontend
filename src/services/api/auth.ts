import { api } from '@/lib/api-client'
import { env } from '@/lib/env'
import type { GoogleAccount } from '@/types/auth'

/**
 * The backend redirects to Google, so open this URL as a full page load, not with fetch.
 * After sign-in the backend sends the browser to `/` (known user), `/register` (new user),
 * or `/login?error=CODE`.
 */
export function getGoogleLoginUrl(account: GoogleAccount): string {
  const params = new URLSearchParams({ account })
  return `${env.NEXT_PUBLIC_API_URL}/v1/auth/google/login?${params}`
}

/**
 * Clears the session and sign-up cookies. Returns 204 No Content and always succeeds.
 */
export function logout(): Promise<void> {
  return api.post<void>('/v1/auth/logout')
}
