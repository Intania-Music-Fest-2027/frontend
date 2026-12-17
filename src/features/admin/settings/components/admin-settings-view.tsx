'use client'

import { Home, Users } from 'lucide-react'
import { toast } from 'sonner'

import { AdminSkeletonCard } from '@/features/admin/components/admin-card'
import { AdminQueryError } from '@/features/admin/components/admin-notice'
import { useAdminSettings, useUpdateAdminSettings } from '@/services/hooks/use-admin'
import type { UpdateSettingsBody } from '@/types/admin/settings'
import { isApiFailure } from '@/types/api-response'

import {
  PAGE_TOGGLE_SETTINGS,
  REGISTRATION_PHASE_LABELS,
  REGISTRATION_ROUND_OPTIONS,
} from '../const'
import { isRoundOpen, nextRegistrationPhase } from '../utils'

import { SettingSectionCard } from './setting-section-card'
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
      <SettingSectionCard
        title="ลงทะเบียน"
        tag="REGISTRATION"
        icon={Users}
        banner={
          <div className="flex items-stretch gap-4 border border-bg-base bg-surface-pink pr-4">
            <div className="w-2 shrink-0 bg-brand-red-ink" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 py-2.5 text-sm text-bg-base">
              <span className="font-medium text-brand-red-dark">สถานะปัจจุบัน:</span>
              <span className="font-semibold">
                {REGISTRATION_PHASE_LABELS[data.registrationPhase]}
              </span>
            </div>
          </div>
        }
      >
        {REGISTRATION_ROUND_OPTIONS.map((round) => (
          <SettingToggleRow
            key={round.key}
            id={`setting-round-${round.key}`}
            title={round.title}
            description={round.description}
            hint={round.hint}
            checked={isRoundOpen(data.registrationPhase, round.key)}
            disabled={isUpdating}
            onCheckedChange={(checked) =>
              handleUpdate({ registrationPhase: nextRegistrationPhase(round.key, checked) })
            }
          />
        ))}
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
