'use client'

import { AdminSkeletonCard } from '@/features/admin/components/admin-card'
import { AdminQueryError } from '@/features/admin/components/admin-notice'
import { NumberBox } from '@/features/admin/dashboard/components/number-box'
import { useAdminDashboard, useAdminSettings } from '@/services/hooks/use-admin'

import { InvitePointsFormCard } from './invite-points-form-card'
import { InviterRankCard } from './inviter-rank-card'

/** Admin Invitation Code point settings and inviter leaderboard. */
export function AdminPointSettingsView() {
  const settings = useAdminSettings()
  const dashboard = useAdminDashboard()

  if (settings.isPending) return <AdminPointSettingsSkeleton />

  if (settings.isError) {
    return (
      <AdminQueryError
        error={settings.error}
        unauthorizedMessage="เข้าสู่ระบบเพื่อจัดการระบบ Invitation Code"
        fallbackMessage="โหลดข้อมูลการตั้งค่า Point ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        onRetry={() => void settings.refetch()}
      />
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {dashboard.isSuccess ? (
        <section aria-label="สรุปการชวนเพื่อน" className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <NumberBox
            tag="INVITED SIGN-UPS"
            label="ลงทะเบียนผ่านการชวน"
            value={dashboard.data.invited}
          />
          <NumberBox tag="TOTAL USERS" label="ผู้ลงทะเบียนทั้งหมด" value={dashboard.data.total} />
        </section>
      ) : null}

      <InvitePointsFormCard invitePoints={settings.data.invitePoints} />

      <InviterRankCard />
    </div>
  )
}

export function AdminPointSettingsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="กำลังโหลด">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <AdminSkeletonCard className="h-28" />
        <AdminSkeletonCard className="h-28" />
      </div>
      <AdminSkeletonCard className="h-72" />
      <AdminSkeletonCard className="h-84" />
    </div>
  )
}
