'use client'

import Link from 'next/link'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useAdminDashboard } from '@/services/hooks/use-admin'
import { isApiFailure } from '@/types/api-response'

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
          <Button asChild variant="secondary">
            <Link href="/login">เข้าสู่ระบบ</Link>
          </Button>
        </Notice>
      )
    }

    if (code === 'FORBIDDEN') {
      return (
        <Notice message="ไม่มีสิทธิ์เข้าถึงหน้านี้ (สำหรับผู้ดูแลระบบเท่านั้น)">
          <Button asChild variant="outline">
            <Link href="/">กลับหน้าแรก</Link>
          </Button>
        </Notice>
      )
    }

    return (
      <Notice message="โหลดข้อมูลแดชบอร์ดไม่สำเร็จ กรุณาลองใหม่อีกครั้ง">
        <Button variant="outline" onClick={() => dashboard.refetch()}>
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
    <div className="flex flex-col gap-4">
      <section aria-label="สรุปยอดลงทะเบียน" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <NumberBox label="ลงทะเบียนทั้งหมด" value={data.total} />
        <NumberBox label="มาจากเพื่อนชวน" value={data.invited} />
      </section>

      <section aria-label="สัดส่วนผู้ลงทะเบียน" className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
    <Alert className="gap-3">
      <AlertDescription>{message}</AlertDescription>
      {children}
    </Alert>
  )
}

export function AdminDashboardSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="กำลังโหลด">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Skeleton className="h-24 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
        <Skeleton className="h-24 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Skeleton className="h-80 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
        <Skeleton className="h-80 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
        <Skeleton className="h-80 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
        <Skeleton className="h-80 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
      </div>
      <Skeleton className="h-80 rounded-lg border-2 border-white/15 bg-[#160204]/80" />
    </div>
  )
}
