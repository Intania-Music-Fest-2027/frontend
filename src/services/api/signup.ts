import { api } from '@/lib/api-client'

export type Gender = 'male' | 'female' | 'lgbtq' | 'unspecified'
export type PickableUserType = 'chula_staff' | 'chula_alumni' | 'other'
export type UserType = 'eng_student' | 'chula_student' | PickableUserType

export interface SignupPrefill {
  email: string
  userType: 'eng_student' | 'chula_student' | 'chula_staff' | null
  /** true: show the user type choice and send userType. false: students, don't send it. */
  canPickUserType: boolean
  studentId: string | null
  year: number | null
  /** Faculty code, "21" is Engineering. */
  faculty: string | null
}

export interface SignupBody {
  firstName: string
  lastName: string
  nickname?: string
  phone: string
  gender: Gender
  engGroup?: string
  userType?: PickableUserType
  userTypeOther?: string
  inviterCode?: string
  pdpaConsent: boolean
}

export interface Profile {
  id: string
  email: string
  userType: UserType
  userTypeOther: string | null
  studentId: string | null
  year: number | null
  faculty: string | null
  engGroup: string | null
  firstName: string
  lastName: string
  nickname: string | null
  phone: string
  gender: Gender
  inviteCode: string
  role: 'user' | 'staff' | 'admin'
  createdAt: string
}

// Both need the imf_signup cookie the Google callback sets for a new user (valid 30 minutes).
export function getSignupPrefill(): Promise<SignupPrefill> {
  return api.get<SignupPrefill>('/signup/prefill')
}

export function signup(body: SignupBody): Promise<Profile> {
  return api.post<Profile>('/signup', body)
}
