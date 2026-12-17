'use client'

import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { isApiFailure } from '@/types/api-response'

import { AdminCard } from './admin-card'

export interface AdminNoticeProps {
  message: string
  children?: React.ReactNode
}

export function AdminNotice({ message, children }: AdminNoticeProps) {
  return (
    <AdminCard contentClassName="flex flex-col gap-4 p-5">
      <div className="flex items-stretch gap-4 border border-bg-base bg-surface-pink pr-4">
        <div className="w-2 shrink-0 bg-brand-red-ink" aria-hidden="true" />
        <div className="flex items-center gap-2.5 py-4 text-sm font-medium text-bg-base">
          <Image src="/icons/alert-circle.svg" alt="" width={16} height={16} className="shrink-0" />
          <span>{message}</span>
        </div>
      </div>
      {children ? <div className="flex justify-start">{children}</div> : null}
    </AdminCard>
  )
}

export interface AdminQueryErrorProps {
  error: unknown
  unauthorizedMessage: string
  fallbackMessage: string
  onRetry: () => void
}

const ACTION_BUTTON_CLASS =
  'h-11 cursor-pointer rounded-none bg-bg-base px-5 font-card font-medium text-white shadow-[4px_4px_0_var(--color-primary)] hover:bg-bg-base/90'

export function AdminQueryError({
  error,
  unauthorizedMessage,
  fallbackMessage,
  onRetry,
}: AdminQueryErrorProps) {
  const code = isApiFailure(error) ? error.code : null

  if (code === 'UNAUTHORIZED') {
    return (
      <AdminNotice message={unauthorizedMessage}>
        <Button asChild className={ACTION_BUTTON_CLASS}>
          <Link href="/login">เข้าสู่ระบบ</Link>
        </Button>
      </AdminNotice>
    )
  }

  if (code === 'FORBIDDEN') {
    return (
      <AdminNotice message="ไม่มีสิทธิ์เข้าถึงหน้านี้ (สำหรับผู้ดูแลระบบเท่านั้น)">
        <Button asChild className={ACTION_BUTTON_CLASS}>
          <Link href="/">กลับหน้าแรก</Link>
        </Button>
      </AdminNotice>
    )
  }

  return (
    <AdminNotice message={fallbackMessage}>
      <Button onClick={onRetry} className={ACTION_BUTTON_CLASS}>
        ลองใหม่
      </Button>
    </AdminNotice>
  )
}
