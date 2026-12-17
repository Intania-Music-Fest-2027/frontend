'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

import { cn } from '@/utils/cn'

type SheetContextValue = {
  open: boolean
  onOpenChange: (open: boolean) => void
  titleId: string
  descriptionId: string
}

const SheetContext = createContext<SheetContextValue | null>(null)

function useSheetContext() {
  const ctx = useContext(SheetContext)
  if (!ctx) throw new Error('BottomSheet components must be used inside <BottomSheet>')
  return ctx
}

const subscribeNoop = () => () => {}
const isClient = () => true
const isServer = () => false

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

type RootProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
}

/** Controlled bottom sheet root providing shared open state and ARIA IDs. */
export function BottomSheet({ open, onOpenChange, children }: RootProps) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <SheetContext.Provider value={{ open, onOpenChange, titleId, descriptionId }}>
      {children}
    </SheetContext.Provider>
  )
}

type ContentProps = {
  children: ReactNode
  className?: string
  /** Block backdrop and Escape dismissal while an async action is running. */
  preventClose?: boolean
}

/**
 * Mobile bottom sheet rendered via createPortal and animated with motion/react.
 * Matches the Figma chamfered top-right edge (24px cut) and handles scroll lock,
 * Escape dismissal, backdrop click, and keyboard focus trapping without Radix Dialog.
 */
export function BottomSheetContent({ children, className, preventClose = false }: ContentProps) {
  const { open, onOpenChange, titleId, descriptionId } = useSheetContext()
  const mounted = useSyncExternalStore(subscribeNoop, isClient, isServer)
  const prefersReducedMotion = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const onOpenChangeRef = useRef(onOpenChange)
  const preventCloseRef = useRef(preventClose)

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange
    preventCloseRef.current = preventClose
  }, [onOpenChange, preventClose])

  useEffect(() => {
    if (!open) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus the dialog panel on open without scrolling the background page.
    panelRef.current?.focus({ preventScroll: true })

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (!preventCloseRef.current) {
          event.preventDefault()
          onOpenChangeRef.current(false)
        }
        return
      }

      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return

      const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      if (focusables.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement

      if (event.shiftKey) {
        if (active === first || active === panel || !panel.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else if (active === last || !panel.contains(active)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [open])

  if (!mounted) return null

  const duration = prefersReducedMotion ? 0 : 0.2

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={() => {
              if (!preventClose) onOpenChange(false)
            }}
            className="fixed inset-0 bg-bg-deep/50"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 mx-auto flex max-h-[92dvh] w-full max-w-[430px] flex-col outline-none"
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

type HeaderProps = {
  /** Small uppercase English label above the title, e.g. "EDIT PROFILE" or "LOG OUT". */
  eyebrow: string
  /** Thai dialog title rendered as the accessible dialog heading. */
  title: string
  /** Disable the close button while an async action is running. */
  closeDisabled?: boolean
}

export function BottomSheetHeader({ eyebrow, title, closeDisabled }: HeaderProps) {
  const { onOpenChange, titleId } = useSheetContext()

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col leading-[1.2] font-medium">
        <p className="font-display text-base tracking-[0.04em] text-brand-red-ink">{eyebrow}</p>
        <h2 id={titleId} className="font-card text-2xl text-bg-base">
          {title}
        </h2>
      </div>
      <button
        type="button"
        disabled={closeDisabled}
        onClick={() => onOpenChange(false)}
        aria-label="ปิดหน้าต่าง"
        className="flex size-8 shrink-0 cursor-pointer items-center justify-center outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50"
      >
        <Image src="/icons/close.svg" alt="" width={32} height={32} />
      </button>
    </div>
  )
}

export function BottomSheetDescription({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const { descriptionId } = useSheetContext()
  return (
    <p id={descriptionId} className={className}>
      {children}
    </p>
  )
}
