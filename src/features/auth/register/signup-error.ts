import { isApiFailure } from '@/types/api-response'

import type { RegisterFormValues } from './schema'

type FormField = keyof RegisterFormValues

const FORM_FIELDS: readonly FormField[] = [
  'firstName',
  'lastName',
  'nickname',
  'phone',
  'gender',
  'engGroup',
  'userType',
  'userTypeOther',
  'inviterCode',
  'pdpaConsent',
]

/** What the form should do after POST /signup fails. */
export type SignupErrorAction =
  /** Send the user back to /login?error=CODE to sign in again. */
  | { type: 'redirect'; loginError: 'SESSION_EXPIRED' | 'ALREADY_SIGNED_UP' }
  /** Show messages under these fields. */
  | { type: 'fields'; errors: { field: FormField; message: string }[] }
  /** Show one message above the submit button. */
  | { type: 'form'; message: string }

export function getSignupErrorAction(error: unknown): SignupErrorAction {
  if (!isApiFailure(error)) {
    return { type: 'form', message: 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่อีกครั้ง' }
  }

  switch (error.code) {
    case 'UNAUTHORIZED':
      // The 30-minute sign-up cookie expired.
      return { type: 'redirect', loginError: 'SESSION_EXPIRED' }
    case 'ALREADY_SIGNED_UP':
      return { type: 'redirect', loginError: 'ALREADY_SIGNED_UP' }
    case 'REGISTRATION_CLOSED':
      return { type: 'form', message: 'ยังไม่เปิดลงทะเบียนสำหรับบัญชีของคุณในรอบนี้' }
    case 'INVITE_NOT_FOUND':
      return { type: 'fields', errors: [{ field: 'inviterCode', message: 'ไม่พบรหัสเชิญนี้' }] }
    case 'INVITE_LIMIT_REACHED':
      // A code can be used by at most 100 people (backend invite.MaxInvitees).
      return {
        type: 'fields',
        errors: [{ field: 'inviterCode', message: 'รหัสเชิญนี้ถูกใช้ครบ 100 ครั้งแล้ว' }],
      }
    case 'VALIDATION_FAILED': {
      // The backend reports fields as "body.firstName".
      const errors = (error.errors ?? [])
        .map((e) => e.location?.replace(/^body\./, ''))
        .filter((field): field is FormField => FORM_FIELDS.some((f) => f === field))
        .map((field) => ({ field, message: 'ข้อมูลไม่ถูกต้อง' }))
      return errors.length > 0
        ? { type: 'fields', errors }
        : { type: 'form', message: 'ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง' }
    }
    default:
      return { type: 'form', message: 'ลงทะเบียนไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' }
  }
}
