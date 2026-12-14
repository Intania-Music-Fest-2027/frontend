'use client'

import { Pie, PieChart } from 'recharts'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { cn } from '@/utils/cn'

import {
  DASHBOARD_CARD_CLASS,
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
    <Card className={cn(DASHBOARD_CARD_CLASS, 'flex h-full flex-col py-5', className)}>
      <CardHeader className="px-5">
        <CardTitle className="text-base font-semibold">
          เป้าหมาย {safeTarget.toLocaleString()} คน
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-5 px-5">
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
                    formatter={(_value, name, item) => {
                      const actualCount =
                        typeof item.payload?.count === 'number' ? item.payload.count : 0
                      const indicatorColor = item.payload?.fill ?? item.color
                      return (
                        <div className="flex w-full items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <span
                              className="size-2.5 shrink-0 rounded-[2px]"
                              style={{ backgroundColor: indicatorColor }}
                            />
                            <span className="text-muted-foreground">{name}</span>
                          </div>
                          <span className="font-mono font-medium tabular-nums text-foreground">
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
                stroke="none"
              />
            </PieChart>
          </ChartContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold tabular-nums text-foreground">{registeredPct}</span>
            <span className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              {safeTotal.toLocaleString()} / {safeTarget.toLocaleString()}
            </span>
          </div>
        </div>

        <ul className="flex flex-col gap-2">
          {legendItems.map((item) => (
            <li key={item.key} className="flex items-center gap-2 text-xs">
              <span
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="truncate text-muted-foreground">{item.label}</span>
              <span className="ml-auto font-semibold tabular-nums text-foreground">
                {item.count.toLocaleString()}
              </span>
              <span className="w-12 shrink-0 text-right tabular-nums text-muted-foreground">
                {item.percent}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
