import type { ChartConfig } from '@/components/ui/chart'
import { GENDER_OPTIONS } from '@/features/auth/register/constants'
import type { GenderKey } from '@/types/admin/dashboard'

// Brand-anchored palette matching globals.css (--primary #d83730, status-gold #e0a100,
// bg-base #1a0305, brand-active #ff6a6f, status-ok #4be08c, brand-red-dark #6e1b18, ...).
export const CHART_PALETTE = [
  '#d83730',
  '#e0a100',
  '#1a0305',
  '#ff6a6f',
  '#4be08c',
  '#6e1b18',
  '#a12d2a',
  '#c09497',
  '#f59e0b',
  '#7f1d1d',
] as const

export const MUTED_SLICE_COLOR = '#c09497'
export const REGISTERED_COLOR = '#d83730'
export const REMAINING_COLOR = '#f4e6e7'
export const DAILY_BAR_COLOR = '#d83730'

export const CHART_TOOLTIP_CLASS =
  'rounded-none border-2 border-bg-base bg-bg-base font-card text-white shadow-[4px_4px_0_var(--color-brand-red-dark)] [&_.text-muted-foreground]:text-text-secondary [&_.text-foreground]:font-display [&_.text-foreground]:text-white'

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
