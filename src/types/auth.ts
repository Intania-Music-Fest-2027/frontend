/**
 * student: Google shows only @student.chula.ac.th accounts.
 * other: any Google account (for the outsider round).
 */
export type GoogleAccount = 'student' | 'other'

export type Gender = 'male' | 'female' | 'lgbtq' | 'unspecified'
export type PickableUserType = 'chula_staff' | 'chula_alumni' | 'other'
export type UserType = 'eng_student' | 'chula_student' | PickableUserType
export type Role = 'user' | 'staff' | 'admin'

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
  role: Role
  createdAt: string
}

/**
 * Only the fields sent are changed. Only names, nickname, phone, and gender can be edited.
 */
export interface UpdateProfileBody {
  firstName?: string
  lastName?: string
  /** Empty string removes the nickname. */
  nickname?: string
  /** 10 digits starting with 0. */
  phone?: string
  gender?: Gender
}
