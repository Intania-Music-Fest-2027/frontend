import type { ChartConfig } from '@/components/ui/chart'
import { GENDER_OPTIONS } from '@/features/auth/register/constants'
import type { GenderKey } from '@/types/admin/dashboard'

export const CHART_PALETTE = [
  '#2563eb',
  '#ea580c',
  '#16a34a',
  '#ca8a04',
  '#db2777',
  '#7c3aed',
  '#0891b2',
  '#65a30d',
  '#f97316',
  '#0d9488',
] as const

export const MUTED_SLICE_COLOR = '#9e8a8c'
export const REGISTERED_COLOR = '#d8141c'
export const REMAINING_COLOR = '#f4e6e7'
export const DAILY_BAR_COLOR = '#d8141c'

export const CHART_TOOLTIP_CLASS =
  'rounded-none border-2 border-bg-base bg-bg-base text-white shadow-[4px_4px_0_var(--color-primary)] [&_.text-muted-foreground]:text-white/75 [&_.text-foreground]:text-white'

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
