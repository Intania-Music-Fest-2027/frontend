import type { RegistrationPhase, SettingsOutputBody } from '@/types/admin/settings'

export type RegistrationRoundKey = Exclude<RegistrationPhase, 'closed'>

export type BooleanSettingKey = {
  [K in keyof SettingsOutputBody]: SettingsOutputBody[K] extends boolean ? K : never
}[keyof SettingsOutputBody]

export interface RegistrationRoundOption {
  key: RegistrationRoundKey
  title: string
  description: string
  hint?: string
}

export interface BooleanSettingOption {
  key: BooleanSettingKey
  title: string
  description: string
  requiresOpenRegistration?: boolean
}

export const REGISTRATION_ROUND_OPTIONS: readonly RegistrationRoundOption[] = [
  {
    key: 'eng',
    title: 'รอบวิศวฯ (Early Bird)',
    description: 'Email Chula (เฉพาะรหัสนิสิตลงท้าย 21)',
  },
  {
    key: 'chula',
    title: 'รอบนิสิตจุฬาฯ (Regular)',
    description: 'Email Chula (นิสิตจุฬาฯ ทุกคณะ)',
    hint: 'เปิดรอบวิศวฯ ให้อัตโนมัติเมื่อเปิดรอบนี้',
  },
  {
    key: 'all',
    title: 'รอบบุคลากรและบุคคลทั่วไป',
    description: 'Email Google (บุคลากร ศิษย์เก่า และบุคคลภายนอก)',
    hint: 'เปิดรอบวิศวฯ และรอบนิสิตจุฬาฯ ให้อัตโนมัติเมื่อเปิดรอบนี้',
  },
]

export const PAGE_TOGGLE_SETTINGS: readonly BooleanSettingOption[] = [
  {
    key: 'groupRankPageOpen',
    title: 'Group Rank Page',
    description: 'เปิด/ปิดหน้าอันดับกลุ่ม',
    requiresOpenRegistration: true,
  },
  {
    key: 'rewardPageOpen',
    title: 'Reward Page',
    description: 'เปิด/ปิดหน้าของรางวัล',
  },
]

export const REGISTRATION_PHASE_LABELS: Record<RegistrationPhase, string> = {
  closed: 'ปิดการลงทะเบียนทั้งหมด',
  eng: 'เปิดรอบวิศวฯ (Early Bird)',
  chula: 'เปิดรอบวิศวฯ และนิสิตจุฬาฯ',
  all: 'เปิดลงทะเบียนทุกรอบ (รวมบุคคลทั่วไป)',
}
