import { facultyName, GENDER_OPTIONS } from '@/features/auth/register/constants'
import { Bucket, FacultyKey, GenderKey, YearKey } from '@/types/admin/dashboard'

import { CHART_PALETTE, GENDER_LABELS, UNKNOWN_FACULTY_LABEL, YEAR_BUCKETS } from './const'

export interface PieChartItem {
  key: string
  label: string
  count: number
  fill: string
}

export function formatPercentage(part: number, total: number): string {
  if (total <= 0) return '0.0%'
  return `${((part / total) * 100).toFixed(1)}%`
}

export function toGenderChartItems(buckets: Bucket<GenderKey>[] | null): PieChartItem[] {
  const counts = new Map<GenderKey, number>()
  for (const bucket of buckets ?? []) {
    counts.set(bucket.key, bucket.count)
  }

  return GENDER_OPTIONS.map((option, index) => ({
    key: option.value,
    label: GENDER_LABELS[option.value],
    count: counts.get(option.value) ?? 0,
    fill: CHART_PALETTE[index % CHART_PALETTE.length],
  }))
}

export function toYearChartItems(buckets: Bucket<YearKey>[] | null): PieChartItem[] {
  const fixedCounts: Record<(typeof YEAR_BUCKETS)[number]['key'], number> = {
    '1': 0,
    '2': 0,
    '3': 0,
    '4': 0,
    '5+': 0,
    none: 0,
  }

  for (const bucket of buckets ?? []) {
    if (bucket.key === 'none') {
      fixedCounts.none += bucket.count
      continue
    }

    const numericYear = Number(bucket.key)
    if (numericYear === 1) fixedCounts['1'] += bucket.count
    else if (numericYear === 2) fixedCounts['2'] += bucket.count
    else if (numericYear === 3) fixedCounts['3'] += bucket.count
    else if (numericYear === 4) fixedCounts['4'] += bucket.count
    else if (Number.isFinite(numericYear) && numericYear >= 5) fixedCounts['5+'] += bucket.count
    else fixedCounts.none += bucket.count
  }

  return YEAR_BUCKETS.map((bucket) => ({
    key: bucket.key,
    label: bucket.label,
    count: fixedCounts[bucket.key],
    fill: bucket.fill,
  }))
}

export function toFacultyChartItems(buckets: Bucket<FacultyKey>[] | null): PieChartItem[] {
  const nonEmpty = (buckets ?? [])
    .filter((bucket) => bucket.count > 0)
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count
      if (a.key === 'none') return 1
      if (b.key === 'none') return -1
      return a.key.localeCompare(b.key)
    })

  return nonEmpty.map((bucket, index) => ({
    key: bucket.key,
    label: bucket.key === 'none' ? UNKNOWN_FACULTY_LABEL : facultyName(bucket.key),
    count: bucket.count,
    fill: CHART_PALETTE[index % CHART_PALETTE.length],
  }))
}
