'use client'

import { Home, Users } from 'lucide-react'
import { toast } from 'sonner'

import { AdminSkeletonCard } from '@/features/admin/components/admin-card'
import { AdminQueryError } from '@/features/admin/components/admin-notice'
import { useAdminSettings, useUpdateAdminSettings } from '@/services/hooks/use-admin'
import type { UpdateSettingsBody } from '@/types/admin/settings'
import { isApiFailure } from '@/types/api-response'

import { PAGE_TOGGLE_SETTINGS, REGISTRATION_PHASE_OPTIONS } from '../const'

import { SettingSectionCard } from './setting-section-card'
import { SettingSelectRow } from './setting-select-row'
import { SettingToggleRow } from './setting-toggle-row'

export function AdminSettingsView() {
  const settings = useAdminSettings()
  const updateSettings = useUpdateAdminSettings()

  if (settings.isPending) return <AdminSettingsSkeleton />

  if (settings.isError) {
    return (
      <AdminQueryError
        error={settings.error}
        unauthorizedMessage="เข้าสู่ระบบเพื่อจัดการการตั้งค่า"
        fallbackMessage="โหลดข้อมูลการตั้งค่าไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        onRetry={() => settings.refetch()}
      />
    )
  }

  const data = settings.data
  const isUpdating = updateSettings.isPending

  const handleUpdate = (patch: UpdateSettingsBody) => {
    updateSettings.mutate(patch, {
      onSuccess: () => {
        toast.success('บันทึกการตั้งค่าแล้ว')
      },
      onError: (error) => {
        const message = isApiFailure(error)
          ? (error.detail ?? 'บันทึกการตั้งค่าไม่สำเร็จ')
          : 'บันทึกการตั้งค่าไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'
        toast.error(message)
      },
    })
  }

  return (
    <div className="flex flex-col gap-5">
      <SettingSectionCard title="ลงทะเบียน" tag="REGISTRATION" icon={Users}>
        <SettingSelectRow
          id="setting-registration-phase"
          title="รอบที่เปิดลงทะเบียน"
          options={REGISTRATION_PHASE_OPTIONS}
          value={data.registrationPhase}
          disabled={isUpdating}
          onValueChange={(registrationPhase) => handleUpdate({ registrationPhase })}
        />
      </SettingSectionCard>

      <SettingSectionCard title="หน้าเว็บ" tag="PAGES" icon={Home}>
        {PAGE_TOGGLE_SETTINGS.map((setting) => {
          const isChecked = data[setting.key]
          const closedWarning =
            setting.requiresOpenRegistration && isChecked && data.registrationPhase === 'closed'
              ? 'หน้านี้จะเข้าใช้งานได้เมื่อเปิดรอบลงทะเบียนอย่างน้อย 1 รอบ'
              : undefined

          return (
            <SettingToggleRow
              key={setting.key}
              id={`setting-page-${setting.key}`}
              title={setting.title}
              description={setting.description}
              warning={closedWarning}
              checked={isChecked}
              disabled={isUpdating}
              onCheckedChange={(checked) => handleUpdate({ [setting.key]: checked })}
            />
          )
        })}
      </SettingSectionCard>
    </div>
  )
}

export function AdminSettingsSkeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="กำลังโหลด">
      <AdminSkeletonCard className="h-72" />
      <AdminSkeletonCard className="h-48" />
    </div>
  )
}
