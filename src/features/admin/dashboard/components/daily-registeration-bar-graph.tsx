'use client'

import dayjs from 'dayjs'
import 'dayjs/locale/th'
import buddhistEra from 'dayjs/plugin/buddhistEra'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { ADMIN_CARD_SURFACE_CLASS, ADMIN_CARD_WRAPPER_CLASS } from '@/features/admin/const'
import { DailySignUp } from '@/types/admin/dashboard'
import { cn } from '@/utils/cn'

import { CHART_TOOLTIP_CLASS, DAILY_REGISTRATION_CHART_CONFIG } from '../const'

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
    <div className={cn(ADMIN_CARD_WRAPPER_CLASS, className)}>
      <section className={cn(ADMIN_CARD_SURFACE_CLASS, 'flex flex-col gap-5 p-5')}>
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-black">{title}</h2>
          <div className="h-[2px] w-full bg-bg-base" aria-hidden="true" />
        </div>

        {data.length > 0 ? (
          <ChartContainer
            config={DAILY_REGISTRATION_CHART_CONFIG}
            className="aspect-auto h-[260px] w-full [&_.recharts-cartesian-axis-tick_text]:fill-bg-base"
          >
            <BarChart
              accessibilityLayer
              data={data}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid vertical={false} stroke="rgba(26, 3, 5, 0.14)" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={{ stroke: '#1a0305', strokeWidth: 1.5 }}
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
                cursor={{ fill: 'rgba(216, 20, 28, 0.1)' }}
                content={
                  <ChartTooltipContent
                    className={CHART_TOOLTIP_CLASS}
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
                radius={[0, 0, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ChartContainer>
        ) : (
          <div className="flex h-[220px] items-center justify-center border border-bg-base bg-surface-pink text-sm font-medium text-bg-base/75">
            ยังไม่มีข้อมูลการลงทะเบียนรายวัน
          </div>
        )}
      </section>
    </div>
  )
}
