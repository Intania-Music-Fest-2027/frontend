'use client'

import dayjs from 'dayjs'
import 'dayjs/locale/th'
import buddhistEra from 'dayjs/plugin/buddhistEra'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'

import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { AdminCard } from '@/features/admin/components/admin-card'
import { ADMIN_DASHED_DIVIDER_CLASS } from '@/features/admin/const'
import { DailySignUp } from '@/types/admin/dashboard'

import { CHART_TOOLTIP_CLASS, DAILY_REGISTRATION_CHART_CONFIG } from '../const'

dayjs.extend(buddhistEra)

export interface DailyRegistrationBarGraphProps {
  data: DailySignUp[]
  title?: string
  className?: string
}

export const DailyRegistrationBarGraph = ({
  data,
  title = 'ลงทะเบียนรายวัน',
  className,
}: DailyRegistrationBarGraphProps) => {
  return (
    <AdminCard as="section" className={className} contentClassName="flex flex-col gap-5 p-5">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-card text-lg leading-[1.2] font-semibold text-bg-base">{title}</h2>
          <span className="bg-bg-base px-2 py-1 font-display text-xs leading-[1.2] font-bold tracking-[0.06em] text-white">
            DAILY
          </span>
        </div>
        <hr className={ADMIN_DASHED_DIVIDER_CLASS} />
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
              axisLine={{ stroke: '#1a0305', strokeWidth: 2 }}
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
              cursor={{ fill: 'rgba(216, 55, 48, 0.12)' }}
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
            <Bar dataKey="count" fill="var(--color-count)" radius={[0, 0, 0, 0]} maxBarSize={44} />
          </BarChart>
        </ChartContainer>
      ) : (
        <div className="flex h-[220px] items-center justify-center border border-bg-base bg-surface-pink text-sm font-medium text-brand-red-dark">
          ยังไม่มีข้อมูลการลงทะเบียนรายวัน
        </div>
      )}
    </AdminCard>
  )
}
