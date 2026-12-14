import type { ChartConfig } from '@/components/ui/chart'
import { GENDER_OPTIONS } from '@/features/auth/register/constants'
import type { GenderKey } from '@/types/admin/dashboard'

export const CHART_PALETTE = [
  '#3889e6',
  '#dc5c28',
  '#229e6d',
  '#d49217',
  '#e05297',
  '#8b5cf6',
  '#06b6d4',
  '#84cc16',
  '#f97316',
  '#14b8a6',
] as const

export const MUTED_SLICE_COLOR = '#9a8083'
export const REGISTERED_COLOR = '#e31b23'
export const REMAINING_COLOR = '#3a0c10'
export const DAILY_BAR_COLOR = '#ffffff'

export const DASHBOARD_CARD_CLASS =
  'rounded-lg border-2 border-white/25 bg-[#160204] ring-0 shadow-[4px_4px_0_#090102]'

export const GENDER_LABELS: Record<GenderKey, string> = Object.fromEntries(
  GENDER_OPTIONS.map((option) => [option.value, option.label]),
) as Record<GenderKey, string>

export const YEAR_BUCKETS = [
  { key: '1', label: 'ปี 1', fill: CHART_PALETTE[0] },
  { key: '2', label: 'ปี 2', fill: CHART_PALETTE[1] },
  { key: '3', label: 'ปี 3', fill: CHART_PALETTE[2] },
  { key: '4', label: 'ปี 4', fill: CHART_PALETTE[3] },
  { key: '5+', label: 'ปี 5 ขึ้นไป', fill: CHART_PALETTE[4] },
  { key: 'none', label: 'ไม่ใช่นิสิต / ไม่ทราบ', fill: MUTED_SLICE_COLOR },
] as const

export const UNKNOWN_FACULTY_LABEL = 'บุคคลทั่วไป'

export const TARGET_PROGRESS_CHART_CONFIG = {
  registered: {
    label: 'ลงทะเบียนแล้ว',
    color: REGISTERED_COLOR,
  },
  remaining: {
    label: 'ยังขาด',
    color: REMAINING_COLOR,
  },
} satisfies ChartConfig

export const DAILY_REGISTRATION_CHART_CONFIG = {
  count: {
    label: 'ลงทะเบียน',
    color: DAILY_BAR_COLOR,
  },
} satisfies ChartConfig
