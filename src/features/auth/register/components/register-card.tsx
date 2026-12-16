import { FoldedCard } from '@/components/folded-card'

/** The white card that holds the sign-up form, and its loading and error states. */
export function RegisterCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative px-5 pb-10">
      <FoldedCard bodyClassName="font-card">
        <h1 className="text-2xl leading-[1.6] font-semibold tracking-[-0.01em] text-black">
          กรอกข้อมูลเพิ่มเติม
        </h1>
        {children}
      </FoldedCard>
    </div>
  )
}
