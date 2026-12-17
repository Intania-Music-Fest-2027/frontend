import { facultyName, GENDER_OPTIONS, USER_TYPE_OPTIONS } from '@/features/auth/register/constants'
import type { Gender, Profile } from '@/types/auth'

/** First character of the user's first name for the folded red avatar badge. */
export function getAvatarInitial(firstName: string): string {
  const first = firstName.trim().charAt(0)
  return first ? first.toUpperCase() : '?'
}

/** Thai display label for a gender enum value. */
export function genderLabel(gender: Gender): string {
  return GENDER_OPTIONS.find((option) => option.value === gender)?.label ?? 'ไม่ระบุ'
}

/** Thai display label for a non-student user type. */
export function userTypeLabel(profile: Profile): string {
  if (profile.userType === 'other') {
    return profile.userTypeOther?.trim() || 'อื่น ๆ'
  }
  return USER_TYPE_OPTIONS.find((option) => option.value === profile.userType)?.label ?? 'นิสิต'
}

/** Subtitle under the user's name, e.g. "ปี 2 · วิศวกรรมศาสตร์" or "บุคลากรจุฬาฯ". */
export function formatAcademicInfo(profile: Profile): string {
  if (profile.year && profile.faculty) {
    return `ปี ${profile.year} · ${facultyName(profile.faculty)}`
  }
  if (profile.faculty) {
    return facultyName(profile.faculty)
  }
  return userTypeLabel(profile)
}
