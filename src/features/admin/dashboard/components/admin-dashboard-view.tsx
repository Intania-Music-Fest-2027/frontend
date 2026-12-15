'use client'

import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ADMIN_CARD_SURFACE_CLASS, ADMIN_CARD_WRAPPER_CLASS } from '@/features/admin/const'
import { useAdminDashboard } from '@/services/hooks/use-admin'
import { isApiFailure } from '@/types/api-response'
import { cn } from '@/utils/cn'

import { toFacultyChartItems, toGenderChartItems, toYearChartItems } from '../utils'

import { DailyRegisterationBarGraph } from './daily-registeration-bar-graph'
import { NumberBox } from './number-box'
import { StatsPieChart } from './stats-pie-chart'
import { TargetRegisterProgressCircle } from './target-register-progress-circle'

export function AdminDashboardView() {
  const dashboard = useAdminDashboard()

  if (dashboard.isPending) return <AdminDashboardSkeleton />

  if (dashboard.isError) {
    const code = isApiFailure(dashboard.error) ? dashboard.error.code : null

    if (code === 'UNAUTHORIZED') {
      return (
        <Notice message="เข้าสู่ระบบเพื่อดูแดชบอร์ดแอดมิน">
          <Button
            asChild
            className="rounded-none bg-bg-base px-5 text-white shadow-[4px_4px_0_var(--color-primary)] hover:bg-bg-base/90"
          >
            <Link href="/login">เข้าสู่ระบบ</Link>
          </Button>
        </Notice>
      )
    }

    if (code === 'FORBIDDEN') {
      return (
        <Notice message="ไม่มีสิทธิ์เข้าถึงหน้านี้ (สำหรับผู้ดูแลระบบเท่านั้น)">
          <Button
            asChild
            className="rounded-none bg-bg-base px-5 text-white shadow-[4px_4px_0_var(--color-primary)] hover:bg-bg-base/90"
          >
            <Link href="/">กลับหน้าแรก</Link>
          </Button>
        </Notice>
      )
    }

    return (
      <Notice message="โหลดข้อมูลแดชบอร์ดไม่สำเร็จ กรุณาลองใหม่อีกครั้ง">
        <Button
          onClick={() => dashboard.refetch()}
          className="rounded-none bg-bg-base px-5 text-white shadow-[4px_4px_0_var(--color-primary)] hover:bg-bg-base/90"
        >
          ลองใหม่
        </Button>
      </Notice>
    )
  }

  const data = dashboard.data
  const genderItems = toGenderChartItems(data.by_gender)
  const yearItems = toYearChartItems(data.by_year)
  const facultyItems = toFacultyChartItems(data.by_faculty)

  return (
    <div className="flex flex-col gap-5">
      <section aria-label="สรุปยอดลงทะเบียน" className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <NumberBox label="ลงทะเบียนทั้งหมด" value={data.total} />
        <NumberBox label="มาจากเพื่อนชวน" value={data.invited} />
      </section>

      <section aria-label="สัดส่วนผู้ลงทะเบียน" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <TargetRegisterProgressCircle total={data.total} target={data.target} />
        <StatsPieChart title="เพศ" items={genderItems} />
        <StatsPieChart title="ชั้นปี" items={yearItems} />
        <StatsPieChart title="คณะ" items={facultyItems} />
      </section>

      <section aria-label="ยอดลงทะเบียนรายวัน">
        <DailyRegisterationBarGraph data={data.daily ?? []} />
      </section>
    </div>
  )
}

function Notice({ message, children }: { message: string; children?: React.ReactNode }) {
  return (
    <div className={ADMIN_CARD_WRAPPER_CLASS}>
      <div className={cn(ADMIN_CARD_SURFACE_CLASS, 'flex flex-col gap-4 p-5')}>
        <div className="flex items-stretch gap-4 border border-bg-base bg-surface-pink pr-4">
          <div className="w-2 shrink-0 bg-brand-red-ink" aria-hidden="true" />
          <div className="flex items-center gap-2.5 py-4 text-sm font-medium text-bg-base">
            <Image
              src="/icons/alert-circle.svg"
              alt=""
              width={16}
              height={16}
              className="shrink-0"
            />
            <span>{message}</span>
          </div>
        </div>
        {children ? <div className="flex justify-start">{children}</div> : null}
      </div>
    </div>
  )
}

export function AdminDashboardSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="กำลังโหลด">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <SkeletonCard className="h-28" />
        <SkeletonCard className="h-28" />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <SkeletonCard className="h-84" />
        <SkeletonCard className="h-84" />
        <SkeletonCard className="h-84" />
        <SkeletonCard className="h-84" />
      </div>
      <SkeletonCard className="h-84" />
    </div>
  )
}

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={ADMIN_CARD_WRAPPER_CLASS}>
      <div className={cn(ADMIN_CARD_SURFACE_CLASS, 'p-5')}>
        <Skeleton className={cn('w-full rounded-none bg-surface-pink', className)} />
      </div>
    </div>
  )
}
