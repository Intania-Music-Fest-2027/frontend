'use client'

import Image from 'next/image'

import { PageHeader } from '@/components/page-header'
import { useMyPoints } from '@/services/hooks/use-points'
import { useSession } from '@/services/hooks/use-session'

/**
 * Title row of Figma "F-07 / Reward — Coming Soon", without its back button: the page is a tab.
 * Signed-in users see their points on the right; guests have no points, so they get no badge.
 */
export function RewardsHeader() {
  const session = useSession()
  const signedIn = session.status === 'authenticated'

  return (
    <PageHeader
      title="ของรางวัล"
      tag={signedIn ? <PointsBadge /> : 'REWARDS'}
      tagClassName={signedIn ? 'gap-2 px-2' : undefined}
    />
  )
}

/** Trophy and points. Shows "–" while the points load or when they cannot be loaded. */
function PointsBadge() {
  const { data: points } = useMyPoints()

  return (
    <>
      <Image src="/icons/trophy.svg" alt="" width={16} height={16} />
      <span className="flex items-end gap-1 font-card tracking-normal">
        <span className="text-xl leading-none font-bold tracking-[-0.02em]">
          {points ? points.total : '–'}
        </span>
        <span className="text-sm leading-none font-normal text-text-secondary">PT</span>
      </span>
    </>
  )
}
