'use client'

import { Pie, PieChart } from 'recharts'

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { ADMIN_CARD_SURFACE_CLASS, ADMIN_CARD_WRAPPER_CLASS } from '@/features/admin/const'
import { cn } from '@/utils/cn'

import { CHART_TOOLTIP_CLASS } from '../const'
import { formatPercentage, PieChartItem } from '../utils'

export interface StatsPieChartProps {
  title: string
  items: PieChartItem[]
  emptyMessage?: string
  className?: string
}

export const StatsPieChart = ({
  title,
  items,
  emptyMessage = 'ยังไม่มีข้อมูล',
  className,
}: StatsPieChartProps) => {
  const total = items.reduce((sum, item) => sum + item.count, 0)
  const nonZeroItems = items.filter((item) => item.count > 0)

  const chartConfig: ChartConfig = Object.fromEntries(
    items.map((item) => [
      item.key,
      {
        label: item.label,
        color: item.fill,
      },
    ]),
  )

  return (
    <div className={cn(ADMIN_CARD_WRAPPER_CLASS, 'h-full', className)}>
      <section className={cn(ADMIN_CARD_SURFACE_CLASS, 'flex h-full flex-col gap-5 p-5')}>
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-black">{title}</h2>
          <div className="h-[2px] w-full bg-bg-base" aria-hidden="true" />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5">
          {total > 0 ? (
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-[196px] w-[196px]"
            >
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent hideLabel className={CHART_TOOLTIP_CLASS} />}
                />
                <Pie
                  data={nonZeroItems}
                  dataKey="count"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  outerRadius="94%"
                  startAngle={90}
                  endAngle={-270}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </PieChart>
            </ChartContainer>
          ) : (
            <div className="mx-auto flex h-[196px] w-[196px] items-center justify-center rounded-full border-2 border-bg-base/20 bg-surface-pink text-xs font-medium text-bg-base/70">
              {emptyMessage}
            </div>
          )}

          {items.length > 0 ? (
            <ul className="flex flex-col gap-2 border-t border-bg-base/15 pt-3">
              {items.map((item) => (
                <li key={item.key} className="flex items-center gap-2 text-xs">
                  <span
                    className="size-3 shrink-0 border border-bg-base/25"
                    style={{ backgroundColor: item.fill }}
                    aria-hidden="true"
                  />
                  <span className="truncate font-medium text-bg-base/80">{item.label}</span>
                  <span className="ml-auto font-semibold tabular-nums text-bg-base">
                    {item.count.toLocaleString()}
                  </span>
                  <span className="w-12 shrink-0 text-right tabular-nums text-bg-base/65">
                    {formatPercentage(item.count, total)}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>
    </div>
  )
}
