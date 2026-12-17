'use client'

import { Pie, PieChart } from 'recharts'

import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { AdminCard } from '@/features/admin/components/admin-card'
import { ADMIN_DASHED_DIVIDER_CLASS } from '@/features/admin/const'
import { cn } from '@/utils/cn'

import {
  CHART_TOOLTIP_CLASS,
  REGISTERED_COLOR,
  REMAINING_COLOR,
  TARGET_PROGRESS_CHART_CONFIG,
} from '../const'
import { formatPercentage } from '../utils'

export interface TargetRegisterProgressCircleProps {
  total: number
  target: number
  className?: string
}

export const TargetRegisterProgressCircle = ({
  total,
  target,
  className,
}: TargetRegisterProgressCircleProps) => {
  const safeTarget = Math.max(target, 0)
  const safeTotal = Math.max(total, 0)
  const remaining = Math.max(safeTarget - safeTotal, 0)
  const registeredPct = formatPercentage(safeTotal, safeTarget)
  const remainingPct = safeTarget > 0 ? formatPercentage(remaining, safeTarget) : '0.0%'

  const chartData =
    safeTarget > 0
      ? [
          {
            key: 'registered',
            label: 'ลงทะเบียนแล้ว',
            value: Math.min(safeTotal, safeTarget),
            count: safeTotal,
            fill: REGISTERED_COLOR,
          },
          {
            key: 'remaining',
            label: 'ยังขาด',
            value: remaining,
            count: remaining,
            fill: REMAINING_COLOR,
          },
        ]
      : [
          {
            key: 'remaining',
            label: 'ยังขาด',
            value: 1,
            count: 0,
            fill: REMAINING_COLOR,
          },
        ]

  const legendItems = [
    {
      key: 'registered',
      label: 'ลงทะเบียนแล้ว',
      count: safeTotal,
      percent: registeredPct,
      color: REGISTERED_COLOR,
    },
    {
      key: 'remaining',
      label: 'ยังขาด',
      count: remaining,
      percent: remainingPct,
      color: REMAINING_COLOR,
    },
  ]

  return (
    <AdminCard
      as="section"
      className={cn('h-full', className)}
      contentClassName="flex h-full flex-col gap-5 p-5"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-card text-lg leading-[1.2] font-semibold text-bg-base">
            เป้าหมาย {safeTarget.toLocaleString()} คน
          </h2>
          <span className="bg-bg-base px-2 py-1 font-display text-xs leading-[1.2] font-bold tracking-[0.06em] text-white">
            TARGET
          </span>
        </div>
        <hr className={ADMIN_DASHED_DIVIDER_CLASS} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5">
        <div className="relative mx-auto flex h-[196px] w-[196px] items-center justify-center">
          <ChartContainer
            config={TARGET_PROGRESS_CHART_CONFIG}
            className="aspect-square h-full w-full"
          >
            <PieChart>
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    hideLabel
                    className={CHART_TOOLTIP_CLASS}
                    formatter={(_value, name, item) => {
                      const actualCount =
                        typeof item.payload?.count === 'number' ? item.payload.count : 0
                      const indicatorColor = item.payload?.fill ?? item.color
                      return (
                        <div className="flex w-full items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <span
                              className="size-2.5 shrink-0"
                              style={{ backgroundColor: indicatorColor }}
                            />
                            <span className="text-text-secondary">{name}</span>
                          </div>
                          <span className="font-display font-bold tabular-nums text-white">
                            {actualCount.toLocaleString()}
                          </span>
                        </div>
                      )
                    }}
                  />
                }
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="label"
                cx="50%"
                cy="50%"
                innerRadius="68%"
                outerRadius="94%"
                startAngle={90}
                endAngle={-270}
                stroke="#ffffff"
                strokeWidth={2}
              />
            </PieChart>
          </ChartContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] tabular-nums text-bg-base">
              {registeredPct}
            </span>
            <span className="mt-1 font-display text-xs font-medium tabular-nums text-brand-red-dark">
              {safeTotal.toLocaleString()} / {safeTarget.toLocaleString()}
            </span>
          </div>
        </div>

        <ul className="flex flex-col gap-2 border-t border-bg-base/15 pt-3">
          {legendItems.map((item) => (
            <li key={item.key} className="flex items-center gap-2 text-xs">
              <span
                className="size-3 shrink-0 border border-bg-base/25"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="truncate font-medium text-bg-base">{item.label}</span>
              <span className="ml-auto font-display text-sm font-bold tabular-nums text-bg-base">
                {item.count.toLocaleString()}
              </span>
              <span className="w-13 shrink-0 text-right font-display font-medium tabular-nums text-brand-red-dark">
                {item.percent}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </AdminCard>
  )
}
