export interface GroupRank {
  /** Groups with the same members share a rank (1, 2, 2, 2, 5). */
  rank: number
  /** Engineering group name, e.g. "Dog". */
  group: string
  /** Users who signed up in this group. */
  members: number
}

export interface GroupRankList {
  /** All 18 engineering groups, best first. */
  groups: GroupRank[]
}
