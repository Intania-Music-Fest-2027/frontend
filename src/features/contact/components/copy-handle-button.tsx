'use client'

import Image from 'next/image'
import { toast } from 'sonner'

/** Copies the account name (e.g. "@intaniamusicfest") so it can be searched in the app. */
export function CopyHandleButton({ handle, platform }: { handle: string; platform: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(handle)
      toast.success(`คัดลอก ${handle} แล้ว`)
    } catch {
      toast.error('คัดลอกไม่สำเร็จ ลองกดค้างที่ชื่อบัญชีเพื่อคัดลอกเอง')
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`คัดลอกชื่อบัญชี ${platform}`}
      className="flex size-13 shrink-0 items-center justify-center border-2 border-bg-base bg-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <Image src="/icons/copy.svg" alt="" width={24} height={24} />
    </button>
  )
}
