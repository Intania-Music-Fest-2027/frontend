'use client'

import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
} from '@/components/ui/bottom-sheet'
import { useLogout } from '@/services/hooks/use-auth'
import type { Profile } from '@/types/auth'

import { getAvatarInitial } from '../utils'

type Props = {
  profile: Profile
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Figma "F-06 / Profile — Logout": bottom sheet confirming sign-out on this device. */
export function LogoutSheet({ profile, open, onOpenChange }: Props) {
  const router = useRouter()
  const logout = useLogout()

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && logout.isPending) return
    onOpenChange(nextOpen)
  }

  function handleConfirmLogout() {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast.success('ออกจากระบบแล้ว')
        onOpenChange(false)
        router.replace('/')
        router.refresh()
      },
      onError: () => {
        toast.error('ออกจากระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง')
      },
    })
  }

  return (
    <BottomSheet open={open} onOpenChange={handleOpenChange}>
      <BottomSheetContent preventClose={logout.isPending}>
        <BottomSheetHeader eyebrow="LOG OUT" title="ออกจากระบบ?" closeDisabled={logout.isPending} />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 bg-surface-pink px-4 py-2">
              <span className="flex size-10 shrink-0 items-center justify-center bg-brand-red-ink p-1 font-card text-2xl leading-[1.2] font-semibold tracking-[0.04em] text-white">
                {getAvatarInitial(profile.firstName)}
              </span>
              <div className="flex min-w-0 flex-1 flex-col text-base text-bg-base">
                <p className="flex flex-wrap gap-x-2 font-card leading-[1.2] font-normal">
                  <span>{profile.firstName}</span>
                  <span>{profile.lastName}</span>
                </p>
                <p className="truncate font-display leading-[1.6] font-medium">{profile.email}</p>
              </div>
            </div>

            <BottomSheetDescription className="font-card text-base leading-[1.6] font-normal text-black">
              คุณจะออกจากบัญชีนี้บนอุปกรณ์เครื่องนี้ และต้องเข้าสู่ระบบอีกครั้งเมื่อกลับมาใช้งาน
            </BottomSheetDescription>
          </div>

          <div className="flex flex-col gap-3">
            <div className="w-full drop-shadow-[4px_4px_0_var(--color-bg-deep)]">
              <button
                type="button"
                disabled={logout.isPending}
                onClick={handleConfirmLogout}
                className="flex h-13 w-full cursor-pointer items-center justify-center bg-primary px-4 py-2 font-card text-lg leading-[1.2] font-semibold whitespace-nowrap text-white [clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-bg-base disabled:opacity-70"
              >
                {logout.isPending ? 'กำลังออกจากระบบ…' : 'ออกจากระบบ'}
              </button>
            </div>

            <BottomSheetClose asChild>
              <button
                type="button"
                disabled={logout.isPending}
                className="flex h-13 w-full cursor-pointer items-center justify-center border-4 border-bg-base bg-white px-4 py-2 font-card text-lg leading-[1.2] font-semibold whitespace-nowrap text-bg-base shadow-[4px_4px_0_var(--color-bg-deep)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"
              >
                ยกเลิก
              </button>
            </BottomSheetClose>
          </div>
        </div>
      </BottomSheetContent>
    </BottomSheet>
  )
}
