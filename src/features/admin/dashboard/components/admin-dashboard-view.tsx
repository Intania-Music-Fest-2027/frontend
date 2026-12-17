'use client'

import { AdminSkeletonCard } from '@/features/admin/components/admin-card'
import { AdminQueryError } from '@/features/admin/components/admin-notice'
import { useAdminDashboard } from '@/services/hooks/use-admin'

import { toFacultyChartItems, toGenderChartItems, toYearChartItems } from '../utils'

import { DailyRegistrationBarGraph } from './daily-registration-bar-graph'
import { NumberBox } from './number-box'
import { StatsPieChart } from './stats-pie-chart'
import { TargetRegisterProgressCircle } from './target-register-progress-circle'

export function AdminDashboardView() {
  const dashboard = useAdminDashboard()

  if (dashboard.isPending) return <AdminDashboardSkeleton />

  if (dashboard.isError) {
    return (
      <AdminQueryError
        error={dashboard.error}
        unauthorizedMessage="เข้าสู่ระบบเพื่อดูแดชบอร์ดแอดมิน"
        fallbackMessage="โหลดข้อมูลแดชบอร์ดไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        onRetry={() => dashboard.refetch()}
      />
    )
  }

  const data = dashboard.data
  const genderItems = toGenderChartItems(data.by_gender)
  const yearItems = toYearChartItems(data.by_year)
  const facultyItems = toFacultyChartItems(data.by_faculty)

  return (
    <div className="flex flex-col gap-5">
      <section aria-label="สรุปยอดลงทะเบียน" className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <NumberBox tag="TOTAL REGISTERED" label="ลงทะเบียนทั้งหมด" value={data.total} />
        <NumberBox tag="FROM INVITES" label="มาจากเพื่อนชวน" value={data.invited} />
      </section>

      <section aria-label="สัดส่วนผู้ลงทะเบียน" className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <TargetRegisterProgressCircle total={data.total} target={data.target} />
        <StatsPieChart title="เพศ" tag="GENDER" items={genderItems} />
        <StatsPieChart title="ชั้นปี" tag="YEAR" items={yearItems} />
        <StatsPieChart title="คณะ" tag="FACULTY" items={facultyItems} />
      </section>

      <section aria-label="ยอดลงทะเบียนรายวัน">
        <DailyRegistrationBarGraph data={data.daily ?? []} />
      </section>
    </div>
  )
}

export function AdminDashboardSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="กำลังโหลด">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <AdminSkeletonCard className="h-28" />
        <AdminSkeletonCard className="h-28" />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <AdminSkeletonCard className="h-84" />
        <AdminSkeletonCard className="h-84" />
        <AdminSkeletonCard className="h-84" />
        <AdminSkeletonCard className="h-84" />
      </div>
      <AdminSkeletonCard className="h-84" />
    </div>
  )
}
