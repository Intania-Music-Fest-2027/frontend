'use client'

import dayjs from 'dayjs'
import 'dayjs/locale/th'
import buddhistEra from 'dayjs/plugin/buddhistEra'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { DailySignUp } from '@/types/admin/dashboard'
import { cn } from '@/utils/cn'

import { DAILY_REGISTRATION_CHART_CONFIG, DASHBOARD_CARD_CLASS } from '../const'

dayjs.extend(buddhistEra)

export interface DailyRegisterationBarGraphProps {
  data: DailySignUp[]
  title?: string
  className?: string
}

export const DailyRegisterationBarGraph = ({
  data,
  title = 'ลงทะเบียนรายวัน',
  className,
}: DailyRegisterationBarGraphProps) => {
  return (
    <Card className={cn(DASHBOARD_CARD_CLASS, 'py-5', className)}>
      <CardHeader className="px-5">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-5">
        {data.length > 0 ? (
          <ChartContainer
            config={DAILY_REGISTRATION_CHART_CONFIG}
            className="aspect-auto h-[260px] w-full"
          >
            <BarChart
              accessibilityLayer
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid vertical={false} stroke="rgba(255, 255, 255, 0.08)" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                tickFormatter={(value: string) => dayjs(value).locale('th').format('D MMM')}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={44}
              />
              <ChartTooltip
                cursor={{ fill: 'rgba(255, 255, 255, 0.06)' }}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) =>
                      typeof value === 'string'
                        ? dayjs(value).locale('th').format('D MMM BBBB')
                        : String(value ?? '')
                    }
                  />
                }
              />
              <Bar
                dataKey="count"
                fill="var(--color-count)"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ChartContainer>
        ) : (
          <div className="flex h-[220px] items-center justify-center rounded-lg bg-muted/40 text-sm text-muted-foreground">
            ยังไม่มีข้อมูลการลงทะเบียนรายวัน
          </div>
        )}
      </CardContent>
    </Card>
  )
}
