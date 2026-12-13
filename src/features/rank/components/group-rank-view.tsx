'use client'

import Link from 'next/link'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useMe } from '@/services/hooks/use-me'
import { useGroupRanks } from '@/services/hooks/use-rank'
import { isApiFailure } from '@/types/api-response'

import { GroupRankRow } from './group-rank-row'

/** Loads the group ranking and highlights the signed-in user's own group. */
export function GroupRankView() {
  const ranks = useGroupRanks()
  // Only used to highlight the user's group; the list still shows if this fails.
  const me = useMe()

  if (ranks.isPending) return <GroupRankSkeleton />

  if (ranks.isError) {
    const code = isApiFailure(ranks.error) ? ranks.error.code : null

    if (code === 'UNAUTHORIZED') {
      return (
        <Notice message="เข้าสู่ระบบเพื่อดูอันดับกลุ่ม">
          <Button asChild variant="secondary">
            <Link href="/login">เข้าสู่ระบบ</Link>
          </Button>
        </Notice>
      )
    }
    if (code === 'RANK_CLOSED') {
      return <Notice message="อันดับกลุ่มยังไม่เปิด รอติดตามเร็ว ๆ นี้" />
    }
    return (
      <Notice message="โหลดอันดับกลุ่มไม่สำเร็จ กรุณาลองใหม่อีกครั้ง">
        <Button variant="outline" onClick={() => ranks.refetch()}>
          ลองใหม่
        </Button>
      </Notice>
    )
  }

  const { groups } = ranks.data
  const myGroup = me.data?.engGroup
  const maxMembers = Math.max(...groups.map((g) => g.members), 0)

  return (
    <ol className="flex flex-col gap-2">
      {groups.map((item) => (
        <GroupRankRow
          key={item.group}
          item={item}
          fill={maxMembers > 0 ? item.members / maxMembers : 0}
          isMine={item.group === myGroup}
        />
      ))}
    </ol>
  )
}

function Notice({ message, children }: { message: string; children?: React.ReactNode }) {
  return (
    <Alert className="gap-3">
      <AlertDescription>{message}</AlertDescription>
      {children}
    </Alert>
  )
}

function GroupRankSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-busy="true" aria-label="กำลังโหลด">
      {Array.from({ length: 8 }, (_, i) => (
        <Skeleton key={i} className="h-12 rounded-xl" />
      ))}
    </div>
  )
}
