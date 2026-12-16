import { FoldedCard } from '@/components/folded-card'

/** Shown when the backend could not tell who is signed in; the user can ask again. */
export function SessionError({ onRetry }: { onRetry: () => void }) {
  return (
    <FoldedCard className="mx-auto w-full max-w-[430px]" bodyClassName="font-card">
      <div role="alert" className="flex flex-col gap-4">
        <p className="leading-[1.6] text-bg-base">โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</p>
        <button
          type="button"
          onClick={onRetry}
          className="h-12 bg-bg-base font-medium text-white shadow-[4px_4px_0_var(--color-primary)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
        >
          ลองใหม่
        </button>
      </div>
    </FoldedCard>
  )
}
