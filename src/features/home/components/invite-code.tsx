'use client'

import Image from 'next/image'
import { toast } from 'sonner'

import { getInviteLink } from '@/features/auth/invite-ref'

type Props = {
  code: string
}

/** The member's invite code, with buttons to copy or share the invite link. */
export function InviteCode({ code }: Props) {
  const link = getInviteLink(code)

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      toast.success('คัดลอกลิงก์ชวนเพื่อนแล้ว')
    } catch {
      toast.error('คัดลอกไม่สำเร็จ ลองกดค้างที่รหัสเพื่อคัดลอกเอง')
    }
  }

  async function share() {
    if (!navigator.share) return copy()
    try {
      await navigator.share({
        title: 'Intania Music Fest 2027',
        text: `มางาน Intania Music Fest 2027 ด้วยกัน! ลงทะเบียนด้วยรหัส ${code}`,
        url: link,
      })
    } catch (error) {
      // Closing the share sheet is not an error.
      if (error instanceof DOMException && error.name === 'AbortError') return
      return copy()
    }
  }

  return (
    <div className="flex items-center gap-4">
      <p className="flex h-13 min-w-0 flex-1 items-center justify-center bg-bg-card px-2 font-display text-[28px] leading-[1.2] font-bold tracking-[0.24em] text-white shadow-[4px_4px_0_var(--color-brand-red-dark)] select-all">
        {code}
      </p>
      <button
        type="button"
        onClick={copy}
        aria-label="คัดลอกลิงก์ชวนเพื่อน"
        className="flex size-13 shrink-0 items-center justify-center bg-white shadow-[4px_4px_0_var(--color-bg-deep)]"
      >
        <Image src="/icons/copy.svg" alt="" width={24} height={24} />
      </button>
      <button
        type="button"
        onClick={share}
        aria-label="แชร์ลิงก์ชวนเพื่อน"
        className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)]"
      >
        <Image src="/icons/share.svg" alt="" width={24} height={24} />
      </button>
    </div>
  )
}
