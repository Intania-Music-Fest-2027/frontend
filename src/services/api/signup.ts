import { api } from '@/lib/api-client'
import { Profile, SignupBody, SignupPrefill } from '@/types/auth'

// Both need the imf_signup cookie the Google callback sets for a new user (valid 30 minutes).
export function getSignupPrefill(): Promise<SignupPrefill> {
  return api.get<SignupPrefill>('/v1/signup/prefill')
}

export function signup(body: SignupBody): Promise<Profile> {
  return api.post<Profile>('/v1/signup', body)
}
