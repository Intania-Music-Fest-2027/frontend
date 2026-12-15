import type { GroupRank } from '@/types/rank'

/**
 * "01", "02", ... as in Figma. Groups with no members have no real rank yet (early on most
 * groups have 0 members and would all tie), so they show "–".
 */
export function formatRank(item: GroupRank): string {
  return item.members > 0 ? String(item.rank).padStart(2, '0') : '–'
}
