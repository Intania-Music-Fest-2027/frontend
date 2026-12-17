'use client'

import { ChevronLeft, ChevronRight, Trophy } from 'lucide-react'
import { useState } from 'react'

import { Skeleton } from '@/components/ui/skeleton'
import { AdminCard } from '@/features/admin/components/admin-card'
import { AdminQueryError } from '@/features/admin/components/admin-notice'
import { ADMIN_DASHED_DIVIDER_CLASS } from '@/features/admin/const'
import { useAdminInviterRank } from '@/services/hooks/use-admin'
import type { InviterRankRow } from '@/types/admin/invite'
import { cn } from '@/utils/cn'

import { INVITER_RANK_PAGE_SIZE } from '../const'
import { formatInviterSubtitle } from '../utils'

/** Paginated leaderboard of users ranked by how many people signed up with their invite code. */
export function InviterRankCard() {
  const [page, setPage] = useState(0)
  const offset = page * INVITER_RANK_PAGE_SIZE
  const rankQuery = useAdminInviterRank({ limit: INVITER_RANK_PAGE_SIZE, offset })

  if (rankQuery.isError) {
    return (
      <AdminQueryError
        error={rankQuery.error}
        unauthorizedMessage="เข้าสู่ระบบเพื่อดูอันดับผู้ชวนเพื่อน"
        fallbackMessage="โหลดอันดับผู้ชวนเพื่อนไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        onRetry={() => void rankQuery.refetch()}
      />
    )
  }

  const total = rankQuery.data?.total ?? 0
  const inviters = rankQuery.data?.inviters ?? []
  const totalPages = Math.max(1, Math.ceil(total / INVITER_RANK_PAGE_SIZE))
  const startRow = total === 0 ? 0 : offset + 1
  const endRow = Math.min(offset + inviters.length, total)

  return (
    <AdminCard as="section" contentClassName="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center bg-brand-red-ink text-white [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
              <Trophy className="size-5" />
            </div>
            <div className="flex flex-col">
              <h2 className="font-card text-xl leading-[1.2] font-semibold text-bg-base">
                อันดับผู้ชวนเพื่อน
              </h2>
              {rankQuery.isSuccess ? (
                <p className="font-card text-xs text-brand-red-dark">
                  แสดง{' '}
                  <span className="font-display font-bold tabular-nums">
                    {startRow.toLocaleString()}–{endRow.toLocaleString()}
                  </span>{' '}
                  จากทั้งหมด{' '}
                  <span className="font-display font-bold tabular-nums">
                    {total.toLocaleString()}
                  </span>{' '}
                  คน
                </p>
              ) : null}
            </div>
          </div>
          <span className="hidden bg-bg-base px-2 py-1 font-display text-xs leading-[1.2] font-bold tracking-[0.06em] text-white sm:inline-block">
            TOP INVITERS
          </span>
        </div>

        <hr className={ADMIN_DASHED_DIVIDER_CLASS} />
      </div>

      {rankQuery.isPending ? (
        <div className="flex flex-col gap-3" aria-busy="true" aria-label="กำลังโหลดอันดับผู้ชวน">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton key={index} className="h-16 w-full rounded-none bg-surface-pink" />
          ))}
        </div>
      ) : inviters.length === 0 ? (
        <div className="flex h-36 items-center justify-center border border-bg-base bg-surface-pink text-sm font-medium text-brand-red-dark">
          ยังไม่มีข้อมูลผู้ชวนเพื่อน
        </div>
      ) : (
        <ol className="flex flex-col divide-y divide-bg-base/15">
          {inviters.map((row) => (
            <InviterRowItem key={row.userId} row={row} />
          ))}
        </ol>
      )}

      {totalPages > 1 ? (
        <div className="flex items-center justify-between gap-3 border-t border-bg-base/15 pt-4">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(0, prev - 1))}
            disabled={page === 0 || rankQuery.isFetching}
            className="inline-flex h-10 cursor-pointer items-center gap-1 border-2 border-bg-base bg-white px-3 font-card text-sm font-semibold text-bg-base transition-colors hover:bg-surface-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg-base disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
            ก่อนหน้า
          </button>

          <p className="font-card text-sm text-brand-red-dark">
            หน้า <span className="font-display font-bold tabular-nums text-bg-base">{page + 1}</span>{' '}
            / <span className="font-display font-bold tabular-nums text-bg-base">{totalPages}</span>
          </p>

          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
            disabled={page >= totalPages - 1 || rankQuery.isFetching}
            className="inline-flex h-10 cursor-pointer items-center gap-1 border-2 border-bg-base bg-white px-3 font-card text-sm font-semibold text-bg-base transition-colors hover:bg-surface-pink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg-base disabled:cursor-not-allowed disabled:opacity-40"
          >
            ถัดไป
            <ChevronRight className="size-4" />
          </button>
        </div>
      ) : null}
    </AdminCard>
  )
}

function InviterRowItem({ row }: { row: InviterRankRow }) {
  const rankBadgeClass =
    row.rank === 1
      ? 'bg-status-gold text-white'
      : row.rank <= 3
        ? 'bg-bg-base text-white'
        : 'border border-bg-base/25 bg-surface-pink text-bg-base'

  return (
    <li className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:gap-4">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center font-display text-lg font-bold tabular-nums',
            rankBadgeClass,
          )}
        >
          {row.rank}
        </span>

        <div className="flex min-w-0 flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="truncate font-card text-base font-semibold text-bg-base">
              {row.firstName} {row.lastName}
            </span>
            {row.nickname ? (
              <span className="font-card text-sm font-medium text-brand-red-dark">
                ({row.nickname})
              </span>
            ) : null}
            {row.engGroup ? (
              <span className="bg-bg-base px-1.5 py-0.5 font-display text-[11px] leading-[1.2] font-bold text-white">
                GROUP {row.engGroup}
              </span>
            ) : null}
          </div>
          <p className="truncate font-card text-xs text-brand-red-dark sm:text-sm">
            {formatInviterSubtitle(row)}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1">
        <p className="flex items-baseline gap-1 whitespace-nowrap">
          <span className="font-display text-2xl leading-[1.1] font-bold tabular-nums text-bg-base">
            {row.invitedCount.toLocaleString()}
          </span>
          <span className="font-card text-xs font-medium text-brand-red-ink">คน</span>
        </p>
        <span className="bg-bg-base px-2 py-0.5 font-display text-xs leading-[1.2] font-bold tabular-nums text-status-ok">
          +{row.invitePoints.toLocaleString()} PT
        </span>
      </div>
    </li>
  )
}
