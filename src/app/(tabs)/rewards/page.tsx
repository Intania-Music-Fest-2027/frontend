import type { Metadata } from 'next'

import { RewardsBody } from '@/features/rewards/components/rewards-body'
import { RewardsHeader } from '@/features/rewards/components/rewards-header'

export const metadata: Metadata = {
  title: 'Rewards',
}

/** Figma "F-07 / Reward — Coming Soon". It takes the group rank's tab in the Chula round. */
export default function RewardsPage() {
  return (
    <main className="flex flex-1 flex-col bg-page-inner">
      <div className="mx-auto w-full max-w-[430px] pt-14 pb-28">
        <RewardsHeader />
        <div className="px-5 pt-6">
          <RewardsBody />
        </div>
      </div>
    </main>
  )
}
