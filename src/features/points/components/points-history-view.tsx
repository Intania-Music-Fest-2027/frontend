'use client'

import Image from 'next/image'
import { useState } from 'react'

import { FoldedButton } from '@/components/folded-button'
import { useMyPointsHistory } from '@/services/hooks/use-points'
import { isApiFailure } from '@/types/api-response'
import type { Profile } from '@/types/auth'
import type { PointTransaction } from '@/types/points'
import { cn } from '@/utils/cn'

import {
  formatTransactionDate,
  formatTransactionTitle,
  getTransactionCategory,
  matchesPointFilter,
  POINT_FILTERS,
  type PointFilter,
} from '../utils'
import { PointsSummaryCard } from './points-summary-card'

/** Figma "F-01 / Home — Point History": total points summary, filters, and transaction history. */
export function PointsHistoryView({ user }: { user: Profile }) {
  const [filter, setFilter] = useState<PointFilter>('all')
  const history = useMyPointsHistory()

  const transactions = history.isSuccess ? history.data.transactions : []
  const filtered = transactions.filter((tx) => matchesPointFilter(tx, filter))

  return (
    <div className="flex flex-col gap-6 px-5 pt-6">
      <PointsSummaryCard engGroup={user.engGroup} />

      <div role="group" aria-label="กรองประวัติ Point" className="flex w-full items-center gap-2">
        {POINT_FILTERS.map((item) => {
          const active = item.id === filter
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={cn(
                'flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center px-2 py-2 font-card text-sm leading-[1.6] whitespace-nowrap outline-offset-2 focus-visible:outline-2 focus-visible:outline-white min-[390px]:px-4',
                active
                  ? 'bg-white font-medium text-bg-base shadow-[4px_4px_0_var(--color-bg-deep)]'
                  : 'bg-bg-base font-semibold text-white',
              )}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <section aria-label="รายการประวัติ Point" className="flex w-full flex-col gap-4">
        {history.isPending ? (
          <HistoryListSkeleton />
        ) : history.isError ? (
          <HistoryError error={history.error} onRetry={() => void history.refetch()} />
        ) : (
          <>
            <p className="font-card text-base leading-[1.6] font-semibold text-white">
              แสดง {filtered.length} รายการ
            </p>
            {filtered.length === 0 ? (
              <div className="bg-bg-base px-6 py-8 text-center font-card text-base leading-[1.6] text-text-secondary">
                {filter === 'all' ? 'ยังไม่มีประวัติ Point' : 'ไม่มีรายการในหมวดหมู่นี้'}
              </div>
            ) : (
              <ul className="flex w-full flex-col bg-bg-base">
                {filtered.map((tx) => (
                  <HistoryItem key={tx.id} transaction={tx} />
                ))}
              </ul>
            )}
          </>
        )}
      </section>
    </div>
  )
}

function HistoryItem({ transaction }: { transaction: PointTransaction }) {
  const isPositive = transaction.amount >= 0
  const formattedAmount =
    transaction.amount > 0 ? `+${transaction.amount}` : String(transaction.amount)

  return (
    <li className="flex items-center justify-between gap-4 bg-bg-base px-6 py-3">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="font-card text-lg leading-[1.6] font-medium break-words text-white">
          {formatTransactionTitle(transaction)}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <time
            dateTime={transaction.createdAt}
            className="font-card text-sm leading-[1.6] font-normal whitespace-nowrap text-text-secondary"
          >
            {formatTransactionDate(transaction.createdAt)}
          </time>
          <span className="border border-text-secondary px-1 font-card text-sm leading-[1.6] font-normal whitespace-nowrap text-text-secondary">
            {getTransactionCategory(transaction.source)}
          </span>
        </div>
      </div>
      <p
        className={cn(
          'flex shrink-0 items-end justify-center gap-1 font-display whitespace-nowrap',
          isPositive ? 'text-status-ok' : 'text-brand-active',
        )}
      >
        <span className="text-2xl leading-[1.2] font-bold [text-box:trim-both_cap_alphabetic]">
          {formattedAmount}
        </span>
        <span className="text-sm leading-normal font-medium [text-box:trim-both_cap_alphabetic]">
          PT
        </span>
      </p>
    </li>
  )
}

function HistoryListSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-4" aria-busy="true" aria-label="กำลังโหลด">
      <div className="h-6 w-28 bg-white/25" />
      <div className="h-60 bg-bg-base/40" />
    </div>
  )
}

function HistoryError({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const code = isApiFailure(error) ? error.code : null

  if (code === 'UNAUTHORIZED') {
    return (
      <div role="alert" className="flex flex-col gap-6 bg-bg-base p-5">
        <p className="font-card text-lg leading-[1.6] font-medium text-white">
          เข้าสู่ระบบเพื่อดูประวัติ Point
        </p>
        <FoldedButton href="/login">
          <Image src="/icons/login.svg" alt="" width={24} height={24} className="relative" />
          <span className="relative">เข้าสู่ระบบ</span>
        </FoldedButton>
      </div>
    )
  }

  return (
    <div role="alert" className="flex flex-col gap-6 bg-bg-base p-5">
      <p className="font-card text-lg leading-[1.6] font-medium text-white">
        โหลดประวัติ Point ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="h-12 cursor-pointer border-2 border-white font-card font-medium text-white shadow-[4px_4px_0_white] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
      >
        ลองใหม่
      </button>
    </div>
  )
}
