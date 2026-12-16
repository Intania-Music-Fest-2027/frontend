import * as z from 'zod'

import { SignupBody } from '@/types/auth'
import { digitsOnly, formatPhone } from '@/utils/phone'

import { isInviteCode } from '../invite-ref'
import { ENG_GROUPS } from './constants'

export { formatPhone }

const requiredText = (message: string) => z.string().trim().min(1, { error: message }).max(100)

type SchemaOptions = {
  needsEngGroup: boolean
  canPickUserType: boolean
}

export function createRegisterSchema({ needsEngGroup, canPickUserType }: SchemaOptions) {
  // Check required fields on the field, not in superRefine: zod skips superRefine until the
  // object is valid, so those errors would show up only after everything else is fixed.
  const engGroup = z
    .string()
    .optional()
    .refine((v) => !needsEngGroup || ENG_GROUPS.some((g) => g === v), {
      error: 'กรุณาเลือก Group',
    })
  const userType = z
    .enum(['chula_staff', 'chula_alumni', 'other'])
    .optional()
    .refine((v) => !canPickUserType || v !== undefined, { error: 'กรุณาเลือกสถานะ' })

  return z
    .object({
      firstName: requiredText('กรุณากรอกชื่อจริง'),
      lastName: requiredText('กรุณากรอกนามสกุล'),
      nickname: requiredText('กรุณากรอกชื่อเล่น').max(50),
      phone: z.string().refine((v) => /^0\d{9}$/.test(digitsOnly(v)), {
        error: 'กรุณากรอกเบอร์โทร 10 หลัก ขึ้นต้นด้วย 0',
      }),
      gender: z.enum(['male', 'female', 'lgbtq', 'unspecified'], { error: 'กรุณาเลือกเพศ' }),
      engGroup,
      userType,
      userTypeOther: z.string().trim().max(100).optional(),
      inviterCode: z
        .string()
        .trim()
        .refine((v) => v === '' || isInviteCode(v), {
          error: 'รหัสเชิญมี 6 ตัว (ตัวอักษรหรือตัวเลข)',
        })
        .optional(),
      pdpaConsent: z.boolean().refine((v) => v, { error: 'กรุณากดยินยอมก่อนลงทะเบียน' }),
    })
    .superRefine((data, ctx) => {
      if (canPickUserType && data.userType === 'other' && !data.userTypeOther) {
        ctx.addIssue({ code: 'custom', path: ['userTypeOther'], message: 'กรุณาระบุสถานะ' })
      }
    })
}

export type RegisterFormValues = z.infer<ReturnType<typeof createRegisterSchema>>

export function toSignupBody(values: RegisterFormValues, options: SchemaOptions): SignupBody {
  const body: SignupBody = {
    firstName: values.firstName,
    lastName: values.lastName,
    nickname: values.nickname,
    phone: digitsOnly(values.phone),
    gender: values.gender,
    pdpaConsent: values.pdpaConsent,
  }
  if (options.needsEngGroup) body.engGroup = values.engGroup
  if (options.canPickUserType) {
    body.userType = values.userType
    if (values.userType === 'other') body.userTypeOther = values.userTypeOther
  }
  if (values.inviterCode) body.inviterCode = values.inviterCode.toUpperCase()
  return body
}
