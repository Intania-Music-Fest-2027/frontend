'use client'

import { useSettings } from '@/services/hooks/use-admin'

import { RewardsComingSoon } from './rewards-coming-soon'

/**
 * "Coming soon" shows only while the admin keeps the reward page closed (`rewardPageOpen` from
 * GET /v1/settings), or when the settings fail to load. Nothing shows while they load.
 */
export function RewardsBody() {
  const { data, isError } = useSettings()
  if (data?.rewardPageOpen === false || (!data && isError)) return <RewardsComingSoon />
  // TODO: show the rewards here once the design for the open page is ready
  return null
}
