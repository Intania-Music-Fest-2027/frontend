import type { GroupRank } from '@/types/rank'

import { formatRank } from '../format'

/** Trims a line box to the cap height, like Figma's "Vertical trim: cap height". */
export const TRIM = '[text-box:trim-both_cap_alphabetic]'

type Props = {
  /** The signed-in user's group, once the ranking has loaded. */
  myGroup?: GroupRank
}

/** Page title and the user's own group. It stays at the top while the list scrolls. */
export function RankHeader({ myGroup }: Props) {
  return (
    <div className="sticky top-0 z-30 bg-primary pt-14">
      <div className="flex items-center justify-between border-b-2 border-bg-base px-5 py-4">
        <h1 className="font-card text-[32px] leading-[1.2] font-semibold text-white">อันดับกลุ่ม</h1>
        <p className="flex font-display leading-[1.2] font-bold tracking-[0.04em] text-white">
          <span
            aria-hidden
            className="w-2 bg-bg-base [clip-path:polygon(100%_0,100%_100%,0_100%)]"
          />
          <span className="flex h-11 items-center bg-bg-base p-3">GROUP RANK</span>
        </p>
      </div>
      {myGroup && <MyGroupCard item={myGroup} />}
    </div>
  )
}

function MyGroupCard({ item }: { item: GroupRank }) {
  return (
    <div className="flex px-5 py-4">
      <div className="flex min-w-0 flex-1 items-center justify-between gap-2 bg-bg-base">
        <div className="flex min-w-0 items-center gap-4">
          <span aria-hidden className="h-22 w-2 shrink-0 bg-white" />
          <div className="flex min-w-0 flex-col items-start gap-1">
            <p className="w-full bg-white px-2 py-1 text-center font-card text-sm leading-[1.2] font-medium text-bg-base">
              กลุ่มของคุณ
            </p>
            <p className="truncate font-display text-2xl leading-[1.2] font-medium tracking-[-0.01em] text-white">
              Group {item.group}
            </p>
          </div>
        </div>
        <dl className="flex shrink-0 gap-1">
          <Stat label="อันดับ">
            <span className={TRIM}>{formatRank(item)}</span>
          </Stat>
          <Stat label="สมาชิก">
            <span className={TRIM}>{item.members}</span>
            <span className={`font-card text-sm font-medium text-text-secondary ${TRIM}`}>คน</span>
          </Stat>
        </dl>
      </div>
      <Fold className="bg-bg-base" />
    </div>
  )
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-end gap-2 px-2">
      <dt className="font-card text-xs leading-[1.2] font-medium text-text-secondary">{label}</dt>
      <dd className="flex items-end gap-1 font-display text-[32px] leading-[1.2] font-bold tracking-[-0.01em] text-white">
        {children}
      </dd>
    </div>
  )
}

/** The folded top-right corner of a card: a 16px strip with its top corner cut off. */
export function Fold({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`w-4 shrink-0 [clip-path:polygon(0_0,100%_16px,100%_100%,0_100%)] ${className}`}
    />
  )
}
