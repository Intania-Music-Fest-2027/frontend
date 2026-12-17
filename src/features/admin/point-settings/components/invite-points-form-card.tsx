'use client'

import { RotateCcw, Save, Share2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import { AdminCard } from '@/features/admin/components/admin-card'
import { ADMIN_DASHED_DIVIDER_CLASS } from '@/features/admin/const'
import { useUpdateAdminSettings } from '@/services/hooks/use-admin'
import type { InvitePoints } from '@/types/admin/settings'
import { isApiFailure } from '@/types/api-response'
import { cn } from '@/utils/cn'

import { INVITE_POINT_RATE_ROWS } from '../const'
import {
  type InvitePointsDraft,
  parseInvitePointsDraft,
  parsePointInput,
  toInvitePointsDraft,
} from '../utils'

export interface InvitePointsFormCardProps {
  invitePoints: InvitePoints
}

/** Form card to configure inviter/invitee point rewards for Engineering vs. other inviters. */
export function InvitePointsFormCard({ invitePoints }: InvitePointsFormCardProps) {
  const updateSettings = useUpdateAdminSettings()
  const [draft, setDraft] = useState<InvitePointsDraft | null>(null)

  const currentValues = draft ?? toInvitePointsDraft(invitePoints)
  const parsed = parseInvitePointsDraft(currentValues)
  const isDirty =
    parsed === null ||
    parsed.engInviter !== invitePoints.engInviter ||
    parsed.engInvitee !== invitePoints.engInvitee ||
    parsed.otherInviter !== invitePoints.otherInviter ||
    parsed.otherInvitee !== invitePoints.otherInvitee

  const isUpdating = updateSettings.isPending

  const handleFieldChange = (key: keyof InvitePoints, value: string) => {
    // Allow empty string while typing, otherwise digits only.
    if (value !== '' && !/^\d+$/.test(value)) return
    setDraft({ ...currentValues, [key]: value })
  }

  const handleReset = () => {
    setDraft(null)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!parsed || !isDirty || isUpdating) return

    updateSettings.mutate(
      { invitePoints: parsed },
      {
        onSuccess: () => {
          setDraft(null)
          toast.success('บันทึกแต้ม Invitation Code แล้ว')
        },
        onError: (error) => {
          const message = isApiFailure(error)
            ? (error.detail ?? 'บันทึกแต้ม Invitation Code ไม่สำเร็จ')
            : 'บันทึกแต้ม Invitation Code ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'
          toast.error(message)
        },
      },
    )
  }

  return (
    <AdminCard as="section" contentClassName="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center bg-brand-red-ink text-white [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
              <Share2 className="size-5" />
            </div>
            <h2 className="font-card text-xl leading-[1.2] font-semibold text-bg-base">
              ตั้งค่าแต้ม Invitation Code
            </h2>
          </div>
          <span className="hidden bg-bg-base px-2 py-1 font-display text-xs leading-[1.2] font-bold tracking-[0.06em] text-white sm:inline-block">
            INVITATION CODE
          </span>
        </div>

        <hr className={ADMIN_DASHED_DIVIDER_CLASS} />

        <div className="flex items-stretch gap-4 border border-bg-base bg-surface-pink pr-4">
          <div className="w-2 shrink-0 bg-brand-red-ink" aria-hidden="true" />
          <p className="py-2.5 text-sm leading-[1.5] font-medium text-bg-base">
            การเปลี่ยนแปลงแต้มจะมีผลเฉพาะการชวนเพื่อนที่เกิดขึ้นหลังจากบันทึกเท่านั้น (ใส่{' '}
            <span className="font-display font-bold">0</span> หากไม่ต้องการแจกแต้ม)
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="overflow-x-auto">
          <div className="min-w-[300px] divide-y divide-bg-base/15">
            <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(84px,1fr)_minmax(84px,1fr)] items-center gap-3 pb-2.5 text-xs font-semibold text-brand-red-dark sm:gap-4 sm:text-sm">
              <span>ผู้ชวน</span>
              <span className="text-center">คนชวนได้ (PT)</span>
              <span className="text-center">คนถูกชวนได้ (PT)</span>
            </div>

            {INVITE_POINT_RATE_ROWS.map((row) => {
              const inviterRaw = currentValues[row.inviterKey]
              const inviteeRaw = currentValues[row.inviteeKey]
              const inviterInvalid = parsePointInput(inviterRaw) === null
              const inviteeInvalid = parsePointInput(inviteeRaw) === null

              return (
                <div
                  key={row.id}
                  className="grid grid-cols-[minmax(0,1.5fr)_minmax(84px,1fr)_minmax(84px,1fr)] items-center gap-3 py-4 sm:gap-4"
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-card text-base font-semibold text-bg-base">
                      {row.label}
                    </span>
                    <span className="font-card text-xs leading-[1.4] text-brand-red-dark sm:text-sm">
                      {row.description}
                    </span>
                  </div>

                  <PointNumberInput
                    id={`invite-point-${row.inviterKey}`}
                    ariaLabel={`${row.label} — คนชวนได้`}
                    value={inviterRaw}
                    invalid={inviterInvalid}
                    disabled={isUpdating}
                    onChange={(value) => handleFieldChange(row.inviterKey, value)}
                  />

                  <PointNumberInput
                    id={`invite-point-${row.inviteeKey}`}
                    ariaLabel={`${row.label} — คนถูกชวนได้`}
                    value={inviteeRaw}
                    invalid={inviteeInvalid}
                    disabled={isUpdating}
                    onChange={(value) => handleFieldChange(row.inviteeKey, value)}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {parsed === null ? (
          <p role="alert" className="font-card text-sm font-medium text-brand-red-ink">
            กรุณากรอกจำนวนแต้มเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไปให้ครบทุกช่อง
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-bg-base/15 pt-4">
          <button
            type="button"
            onClick={handleReset}
            disabled={!isDirty || isUpdating}
            className="inline-flex h-11 cursor-pointer items-center gap-2 border-2 border-bg-base bg-white px-4 font-card text-sm font-semibold text-bg-base transition-colors hover:bg-surface-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg-base disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="size-4" />
            รีเซ็ต
          </button>

          <button
            type="submit"
            disabled={!isDirty || parsed === null || isUpdating}
            className="inline-flex h-11 cursor-pointer items-center gap-2 bg-bg-base px-5 font-card text-sm font-semibold text-white shadow-[4px_4px_0_var(--color-primary)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg-base disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Save className="size-4" />
            {isUpdating ? 'กำลังบันทึก...' : 'บันทึกการตั้งค่า'}
          </button>
        </div>
      </form>
    </AdminCard>
  )
}

function PointNumberInput({
  id,
  ariaLabel,
  value,
  invalid,
  disabled,
  onChange,
}: {
  id: string
  ariaLabel: string
  value: string
  invalid: boolean
  disabled: boolean
  onChange: (value: string) => void
}) {
  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      aria-label={ariaLabel}
      aria-invalid={invalid}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        'h-11 w-full max-w-[120px] justify-self-center border-2 bg-white px-3 text-center font-display text-xl font-bold tabular-nums text-bg-base transition-colors outline-none focus:bg-surface-pink disabled:cursor-not-allowed disabled:opacity-50',
        invalid ? 'border-brand-red-ink bg-surface-pink' : 'border-bg-base focus:border-primary',
      )}
    />
  )
}
