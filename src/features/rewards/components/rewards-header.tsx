'use client'

import Image from 'next/image'

import { PageHeader } from '@/components/page-header'
import { useMyPoints } from '@/services/hooks/use-points'

/**
 * Title row of Figma "F-07 / Reward — Coming Soon", without its back button: the page is a tab.
 * The points show "–" while they load, or when there are none to show (guests).
 */
export function RewardsHeader() {
  const { data: points } = useMyPoints()

  return (
    <PageHeader
      title="ของรางวัล"
      tag={
        <span className="flex items-center gap-2">
          <Image src="/icons/trophy.svg" alt="" width={16} height={16} />
          <span className="flex items-end gap-1 font-card tracking-normal">
            <span className="text-xl leading-none font-bold tracking-[-0.02em]">
              {points ? points.total : '–'}
            </span>
            <span className="text-sm leading-none font-normal text-text-secondary">PT</span>
          </span>
        </span>
      }
    />
  )
}
