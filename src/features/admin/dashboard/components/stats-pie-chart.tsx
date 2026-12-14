'use client'

import { Pie, PieChart } from 'recharts'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { cn } from '@/utils/cn'

import { DASHBOARD_CARD_CLASS } from '../const'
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
    <Card className={cn(DASHBOARD_CARD_CLASS, 'flex h-full flex-col py-5', className)}>
      <CardHeader className="px-5">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-5 px-5">
        {total > 0 ? (
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square h-[196px] w-[196px]"
          >
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              <Pie
                data={nonZeroItems}
                dataKey="count"
                nameKey="label"
                cx="50%"
                cy="50%"
                outerRadius="94%"
                startAngle={90}
                endAngle={-270}
                stroke="var(--color-card)"
                strokeWidth={1.5}
              />
            </PieChart>
          </ChartContainer>
        ) : (
          <div className="mx-auto flex h-[196px] w-[196px] items-center justify-center rounded-full bg-muted/60 text-xs text-muted-foreground">
            {emptyMessage}
          </div>
        )}

        {items.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-2 text-xs">
                <span
                  className="size-2.5 shrink-0 rounded-[3px]"
                  style={{ backgroundColor: item.fill }}
                  aria-hidden="true"
                />
                <span className="truncate text-muted-foreground">{item.label}</span>
                <span className="ml-auto font-semibold tabular-nums text-foreground">
                  {item.count.toLocaleString()}
                </span>
                <span className="w-12 shrink-0 text-right tabular-nums text-muted-foreground">
                  {formatPercentage(item.count, total)}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </CardContent>
    </Card>
  )
}
