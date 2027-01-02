'use client'

import Image from 'next/image'
import { useState } from 'react'

import { useMyInvite } from '@/services/hooks/use-invite'

import { FriendCodeSheet } from './friend-code-sheet'

/**
 * The button that opens the friend-code sheet. It shows only once GET /v1/me/invite says the
 * user has not entered a friend's code yet, since each account can enter one code.
 */
export function FriendCodeEntry() {
  const { data } = useMyInvite()
  const [open, setOpen] = useState(false)

  if (data?.invited !== false) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 bg-primary p-2 font-card leading-[1.2] font-medium text-white drop-shadow-[4px_4px_0_white] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
      >
        <Image src="/icons/ticket-white.svg" alt="" width={20} height={20} />
        กรอกโค้ดจากเพื่อนตรงนี้เลย
      </button>
      <FriendCodeSheet open={open} onOpenChange={setOpen} />
    </>
  )
}
