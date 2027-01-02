'use client'

import { useId, useState } from 'react'
import { toast } from 'sonner'

import { FoldedSubmitButton } from '@/components/folded-button'
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
} from '@/components/ui/bottom-sheet'
import { useApplyInvite } from '@/services/hooks/use-invite'
import { isApiFailure } from '@/types/api-response'

/** Invite codes are 6 letters or digits (backend invite code format). */
const CODE_LENGTH = 6

/** What the sheet should do after POST /v1/me/invite fails. */
type ApplyErrorAction =
  /** Show the message under the code field and let the user fix the code. */
  | { type: 'field'; message: string }
  /** The account can no longer enter a code: close the sheet and show a toast. */
  | { type: 'close'; message: string }

function getApplyErrorAction(error: unknown): ApplyErrorAction {
  if (!isApiFailure(error)) {
    return { type: 'field', message: 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่อีกครั้ง' }
  }

  switch (error.code) {
    case 'INVITE_NOT_FOUND':
      return { type: 'field', message: 'ไม่พบโค้ดนี้ กรุณาตรวจสอบอีกครั้ง' }
    case 'SELF_INVITE':
      return { type: 'field', message: 'ใช้โค้ดของตัวเองไม่ได้' }
    case 'INVITE_LIMIT_REACHED':
      // A code can be used by at most 100 people (backend invite.MaxInvitees).
      return { type: 'field', message: 'โค้ดนี้ถูกใช้ครบ 100 ครั้งแล้ว' }
    case 'VALIDATION_FAILED':
      return { type: 'field', message: `โค้ดต้องเป็นตัวอักษรหรือตัวเลข ${CODE_LENGTH} ตัว` }
    case 'ALREADY_INVITED':
      return { type: 'close', message: 'บัญชีนี้กรอกโค้ดเพื่อนไปแล้ว' }
    case 'UNAUTHORIZED':
      return { type: 'field', message: 'กรุณาเข้าสู่ระบบอีกครั้ง' }
    default:
      return { type: 'field', message: 'ยืนยันโค้ดไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' }
  }
}

/** Keeps letters and digits only, upper-cased, up to the code length. */
function normalizeCode(value: string) {
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, CODE_LENGTH)
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Figma "F-01 / Home — Code": enter a friend's invite code after sign-up, once per account. */
export function FriendCodeSheet({ open, onOpenChange }: Props) {
  const inputId = useId()
  const errorId = useId()
  const applyInvite = useApplyInvite()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && applyInvite.isPending) return
    if (!nextOpen) {
      setCode('')
      setError(null)
    }
    onOpenChange(nextOpen)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code.length !== CODE_LENGTH || applyInvite.isPending) return
    setError(null)

    applyInvite.mutate(
      { code },
      {
        onSuccess: ({ points, inviterNickname }) => {
          const from = inviterNickname ? ` จากโค้ดของ ${inviterNickname}` : ''
          toast.success(points > 0 ? `ได้รับ ${points} Point${from}` : `ใช้โค้ดเพื่อนแล้ว${from}`)
          handleOpenChange(false)
        },
        onError: (err) => {
          const action = getApplyErrorAction(err)
          if (action.type === 'close') {
            toast.error(action.message)
            handleOpenChange(false)
          } else {
            setError(action.message)
          }
        },
      },
    )
  }

  return (
    <BottomSheet open={open} onOpenChange={handleOpenChange}>
      <BottomSheetContent preventClose={applyInvite.isPending} className="gap-4">
        <div className="flex flex-col gap-1">
          <BottomSheetHeader
            eyebrow="FRIEND CODE"
            title="กรอกโค้ดเพื่อน"
            closeDisabled={applyInvite.isPending}
          />
          <BottomSheetDescription className="font-card text-base leading-[1.6] font-normal text-black">
            กรอกได้ 1 ครั้งต่อบัญชี
          </BottomSheetDescription>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 font-card">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between leading-[1.6]">
              <label htmlFor={inputId} className="text-base text-black">
                โค้ดเพื่อน {CODE_LENGTH} หลัก
              </label>
              <span aria-hidden className="text-sm font-bold text-brand-red-ink">
                {code.length}/{CODE_LENGTH}
              </span>
            </div>
            <input
              id={inputId}
              value={code}
              onChange={(event) => {
                setCode(normalizeCode(event.target.value))
                setError(null)
              }}
              placeholder={'●'.repeat(CODE_LENGTH)}
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="done"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className="h-[62px] w-full border-2 border-bg-base bg-white px-6 text-center indent-[0.24em] font-display text-2xl font-bold tracking-[0.24em] text-bg-base outline-none placeholder:font-card placeholder:text-xl placeholder:font-normal placeholder:tracking-[0.4em] placeholder:text-text-muted focus-visible:border-primary aria-invalid:border-primary"
            />
            {error && (
              <p id={errorId} role="alert" className="text-sm leading-[1.6] text-brand-red-ink">
                {error}
              </p>
            )}
          </div>

          <FoldedSubmitButton
            variant="red-on-light"
            disabled={code.length !== CODE_LENGTH || applyInvite.isPending}
            className="focus-visible:outline-bg-base"
          >
            <span className="relative">{applyInvite.isPending ? 'กำลังยืนยัน…' : 'ยืนยันโค้ด'}</span>
          </FoldedSubmitButton>
        </form>
      </BottomSheetContent>
    </BottomSheet>
  )
}
