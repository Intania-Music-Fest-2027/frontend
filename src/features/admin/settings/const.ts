import type { RegistrationPhase, SettingsOutputBody } from '@/types/admin/settings'

export type BooleanSettingKey = {
  [K in keyof SettingsOutputBody]: SettingsOutputBody[K] extends boolean ? K : never
}[keyof SettingsOutputBody]

export interface RegistrationPhaseOption {
  value: RegistrationPhase
  label: string
  description: string
}

export interface BooleanSettingOption {
  key: BooleanSettingKey
  title: string
  description: string
  requiresOpenRegistration?: boolean
}

/** Phases are cumulative: each one also keeps the rounds before it open. */
export const REGISTRATION_PHASE_OPTIONS: readonly RegistrationPhaseOption[] = [
  {
    value: 'closed',
    label: 'ปิดการลงทะเบียน',
    description: 'ยังไม่เปิดให้ลงทะเบียนทุกรอบ',
  },
  {
    value: 'eng',
    label: 'รอบวิศวฯ (Early Bird)',
    description: 'Email Chula (เฉพาะรหัสนิสิตลงท้าย 21)',
  },
  {
    value: 'chula',
    label: 'รอบนิสิตจุฬาฯ (Regular)',
    description: 'Email Chula (นิสิตจุฬาฯ ทุกคณะ) รวมรอบวิศวฯ',
  },
  {
    value: 'all',
    label: 'รอบบุคลากรและบุคคลทั่วไป',
    description: 'Email Google (บุคลากร ศิษย์เก่า และบุคคลภายนอก) รวมทุกรอบก่อนหน้า',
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
