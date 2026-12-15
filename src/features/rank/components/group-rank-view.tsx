'use client'

import Image from 'next/image'

import { FoldedButton } from '@/components/folded-button'
import { useGroupRanks } from '@/services/hooks/use-rank'
import { isApiFailure } from '@/types/api-response'

import { RankHeader } from './rank-header'
import { RankTable } from './rank-table'
import { TopGroups } from './top-groups'

type Props = {
  /** The signed-in user's Engineering group, highlighted in the list. */
  myGroup: string | null
}

/**
 * Figma "F-03 / Group Rank". Groups are ranked by how many members signed up (the Figma
 * mock shows points; the team chose member counts).
 */
export function GroupRankView({ myGroup }: Props) {
  const ranks = useGroupRanks()
  // After a failed refetch React Query keeps the old data; show the error, not stale numbers.
  const groups = ranks.isSuccess ? ranks.data.groups : undefined

  return (
    <>
      <RankHeader myGroup={groups?.find((g) => g.group === myGroup)} />
      <div className="flex flex-col gap-6 px-5 pt-2 pb-10">
        {ranks.isPending ? (
          <RankSkeleton />
        ) : ranks.isError ? (
          <RankError error={ranks.error} onRetry={() => ranks.refetch()} />
        ) : (
          <>
            <TopGroups groups={ranks.data.groups.slice(0, 3)} />
            <RankTable groups={ranks.data.groups.slice(3)} myGroup={myGroup} />
          </>
        )}
      </div>
    </>
  )
}

function RankError({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const code = isApiFailure(error) ? error.code : null

  if (code === 'UNAUTHORIZED') {
    return (
      <Notice message="เข้าสู่ระบบเพื่อดูอันดับกลุ่ม">
        <FoldedButton href="/login">
          <Image src="/icons/login.svg" alt="" width={24} height={24} className="relative" />
          <span className="relative">เข้าสู่ระบบ</span>
        </FoldedButton>
      </Notice>
    )
  }
  if (code === 'RANK_CLOSED') {
    return <Notice message="อันดับกลุ่มยังไม่เปิด รอติดตามเร็ว ๆ นี้" />
  }
  return (
    <Notice message="โหลดอันดับกลุ่มไม่สำเร็จ กรุณาลองใหม่อีกครั้ง">
      <button
        type="button"
        onClick={onRetry}
        className="h-12 border-2 border-white font-card font-medium text-white shadow-[4px_4px_0_white] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
      >
        ลองใหม่
      </button>
    </Notice>
  )
}

function Notice({ message, children }: { message: string; children?: React.ReactNode }) {
  return (
    <div role="alert" className="flex flex-col gap-6 bg-bg-base p-5">
      <p className="font-card text-lg leading-[1.6] font-medium text-white">{message}</p>
      {children}
    </div>
  )
}

function RankSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-4" aria-busy="true" aria-label="กำลังโหลด">
      <div className="h-22 bg-white/30" />
      <div className="grid grid-cols-2 gap-4">
        <div className="h-31 bg-bg-base/40" />
        <div className="h-31 bg-bg-base/40" />
      </div>
      <div className="mt-2 h-[600px] bg-bg-base/40" />
    </div>
  )
}
