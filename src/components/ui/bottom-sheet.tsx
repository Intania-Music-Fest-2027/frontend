'use client'

import Image from 'next/image'
import type { ComponentProps } from 'react'
import { Dialog as DialogPrimitive } from 'radix-ui'

import { cn } from '@/utils/cn'

export const BottomSheet = DialogPrimitive.Root
export const BottomSheetTrigger = DialogPrimitive.Trigger
export const BottomSheetClose = DialogPrimitive.Close
export const BottomSheetDescription = DialogPrimitive.Description

type ContentProps = ComponentProps<typeof DialogPrimitive.Content> & {
  /** Block backdrop and Escape dismissal while an async action is running. */
  preventClose?: boolean
}

/**
 * Mobile bottom sheet built on Radix UI Dialog with the Figma redesign's chamfered top-right
 * edge (24px cut). Portals above the fixed TabBar with focus trapping and scroll locking.
 */
export function BottomSheetContent({
  children,
  className,
  preventClose = false,
  onEscapeKeyDown,
  onPointerDownOutside,
  onInteractOutside,
  ...props
}: ContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-bg-deep/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <DialogPrimitive.Content
        onEscapeKeyDown={(event) => {
          if (preventClose) event.preventDefault()
          onEscapeKeyDown?.(event)
        }}
        onPointerDownOutside={(event) => {
          if (preventClose) event.preventDefault()
          onPointerDownOutside?.(event)
        }}
        onInteractOutside={(event) => {
          if (preventClose) event.preventDefault()
          onInteractOutside?.(event)
        }}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-[430px] flex-col outline-none duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom"
        {...props}
      >
        <div
          aria-hidden
          className="h-6 shrink-0 bg-white [clip-path:polygon(0_0,calc(100%-24px)_0,100%_100%,0_100%)]"
        />
        <div
          className={cn(
            '-mt-px flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto bg-white px-5 pt-px pb-[max(4rem,calc(env(safe-area-inset-bottom)+2rem))]',
            className,
          )}
        >
          {children}
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

type HeaderProps = {
  /** Small uppercase English label above the title, e.g. "EDIT PROFILE" or "LOG OUT". */
  eyebrow: string
  /** Thai dialog title rendered as the accessible Dialog.Title. */
  title: string
  /** Disable the close button while an async action is running. */
  closeDisabled?: boolean
}

export function BottomSheetHeader({ eyebrow, title, closeDisabled }: HeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col leading-[1.2] font-medium">
        <p className="font-display text-base tracking-[0.04em] text-brand-red-ink">{eyebrow}</p>
        <DialogPrimitive.Title className="font-card text-2xl text-bg-base">
          {title}
        </DialogPrimitive.Title>
      </div>
      <DialogPrimitive.Close
        type="button"
        disabled={closeDisabled}
        aria-label="ปิดหน้าต่าง"
        className="flex size-8 shrink-0 cursor-pointer items-center justify-center outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
      >
        <Image src="/icons/close.svg" alt="" width={32} height={32} />
      </DialogPrimitive.Close>
    </div>
  )
}
