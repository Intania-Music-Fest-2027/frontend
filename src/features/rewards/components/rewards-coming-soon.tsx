import Image from 'next/image'

import { FoldedCard } from '@/components/folded-card'

const MYSTERY_ITEMS = ['01', '02', '03', '04'] as const

/**
 * Body of Figma "F-07 / Reward — Coming Soon": a notice card and four locked mystery items.
 * The real reward list comes in the next phase.
 */
export function RewardsComingSoon() {
  return (
    <div className="flex flex-col gap-5">
      <FoldedCard
        className="drop-shadow-[4px_4px_0_var(--color-brand-red-dark)]"
        bodyClassName="items-start gap-2 pt-0 pb-4"
      >
        <p className="bg-bg-base px-2 py-1 font-card text-sm leading-[1.2] font-bold text-white">
          REWARDS COMING SOON
        </p>
        <h2 className="font-card text-xl leading-[1.2] font-normal text-bg-base min-[360px]:text-2xl">
          เตรียมพบกับรางวัลสุดพิเศษ!
        </h2>
      </FoldedCard>

      <ul aria-label="ของรางวัลที่จะเปิดเร็ว ๆ นี้" className="grid grid-cols-2 gap-4">
        {MYSTERY_ITEMS.map((n) => (
          <li
            key={n}
            className="flex min-w-0 flex-col gap-2 bg-bg-card p-3 shadow-[4px_4px_0_var(--color-brand-red-dark)]"
          >
            <div
              aria-hidden
              className="flex h-24 items-center justify-center border-2 border-dashed border-white font-card text-[32px] leading-[1.2] font-bold text-text-secondary"
            >
              ?
            </div>
            <div className="flex flex-col items-start gap-1 font-card leading-[1.2]">
              <p className="text-base font-bold text-white">MYSTERY ITEM {n}</p>
              <p className="bg-white px-2 py-1 text-sm font-normal text-bg-base">??? PT</p>
            </div>
            <p className="flex h-11 items-center justify-center gap-2 border-2 border-dashed border-text-secondary p-2 font-card text-base leading-[1.2] whitespace-nowrap text-text-secondary">
              <Image src="/icons/lock-pink.svg" alt="" width={20} height={20} />
              เร็ว ๆ นี้
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
