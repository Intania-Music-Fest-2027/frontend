import { api } from '@/lib/api-client'
import type { ApplyInviteBody, ApplyInviteResult, MyInvite } from '@/types/invite'

// Needs a signed-in user (401 UNAUTHORIZED otherwise).
export function getMyInvite(): Promise<MyInvite> {
  return api.get<MyInvite>('/v1/me/invite')
}

/**
 * Enters a friend's invite code after sign-up. Fails with INVITE_NOT_FOUND, SELF_INVITE,
 * ALREADY_INVITED or INVITE_LIMIT_REACHED.
 */
export function applyInvite(body: ApplyInviteBody): Promise<ApplyInviteResult> {
  return api.post<ApplyInviteResult>('/v1/me/invite', body)
}
