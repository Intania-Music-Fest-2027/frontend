import * as z from 'zod'

import { isApiFailure } from '@/types/api-response'
import type { Profile, UpdateProfileBody } from '@/types/auth'
import { digitsOnly, formatPhone } from '@/utils/phone'

// Zod's own messages are in English, so every check here gives a Thai one.
export const editProfileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, { error: 'กรุณากรอกชื่อจริง' })
    .max(100, { error: 'ชื่อจริงยาวได้ไม่เกิน 100 ตัวอักษร' }),
  lastName: z
    .string()
    .trim()
    .min(1, { error: 'กรุณากรอกนามสกุล' })
    .max(100, { error: 'นามสกุลยาวได้ไม่เกิน 100 ตัวอักษร' }),
  nickname: z.string().trim().max(50, { error: 'ชื่อเล่นยาวได้ไม่เกิน 50 ตัวอักษร' }),
  phone: z.string().refine((v) => /^0\d{9}$/.test(digitsOnly(v)), {
    error: 'กรุณากรอกเบอร์โทร 10 หลัก ขึ้นต้นด้วย 0',
  }),
  gender: z.enum(['male', 'female', 'lgbtq', 'unspecified'], { error: 'กรุณาเลือกเพศ' }),
})

export type EditProfileFormValues = z.infer<typeof editProfileSchema>

export function profileToFormValues(profile: Profile): EditProfileFormValues {
  return {
    firstName: profile.firstName,
    lastName: profile.lastName,
    nickname: profile.nickname ?? '',
    phone: formatPhone(profile.phone),
    gender: profile.gender,
  }
}

/** Build a PATCH /v1/me body containing only fields that changed from the current profile. */
export function toUpdateProfileBody(
  values: EditProfileFormValues,
  current: Profile,
): UpdateProfileBody {
  const body: UpdateProfileBody = {}
  const firstName = values.firstName.trim()
  const lastName = values.lastName.trim()
  const nickname = values.nickname.trim()
  const phone = digitsOnly(values.phone)

  if (firstName !== current.firstName) body.firstName = firstName
  if (lastName !== current.lastName) body.lastName = lastName
  if (nickname !== (current.nickname ?? '')) body.nickname = nickname
  if (phone !== current.phone) body.phone = phone
  if (values.gender !== current.gender) body.gender = values.gender

  return body
}

type EditField = keyof EditProfileFormValues

const EDIT_FIELDS: readonly EditField[] = ['firstName', 'lastName', 'nickname', 'phone', 'gender']

export type EditProfileErrorAction =
  | { type: 'redirect'; loginError: 'SESSION_EXPIRED' }
  | { type: 'fields'; errors: { field: EditField; message: string }[] }
  | { type: 'form'; message: string }

export function getEditProfileErrorAction(error: unknown): EditProfileErrorAction {
  if (!isApiFailure(error)) {
    return { type: 'form', message: 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่อีกครั้ง' }
  }

  switch (error.code) {
    case 'UNAUTHORIZED':
      return { type: 'redirect', loginError: 'SESSION_EXPIRED' }
    case 'VALIDATION_FAILED': {
      const errors = (error.errors ?? [])
        .map((e) => e.location?.replace(/^body\./, ''))
        .filter((field): field is EditField => EDIT_FIELDS.some((f) => f === field))
        .map((field) => ({ field, message: 'ข้อมูลไม่ถูกต้อง' }))
      return errors.length > 0
        ? { type: 'fields', errors }
        : { type: 'form', message: 'ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง' }
    }
    default:
      return { type: 'form', message: 'บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' }
  }
}
