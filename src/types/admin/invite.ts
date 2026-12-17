import type { UserType } from '@/types/auth'

/** Query parameters for GET /v1/admin/invite/rank. */
export interface InviterRankParams {
  /** Rows per page (1–1000, default 50). */
  limit?: number
  /** Rows to skip (0+, default 0). */
  offset?: number
}

export interface InviterRankRow {
  /** Position by invitedCount. Users with the same count share a rank (1, 2, 2, 4). */
  rank: number
  /** User id (UUID). */
  userId: string
  firstName: string
  lastName: string
  /** Missing when the user has no nickname. */
  nickname?: string
  /** Missing for non-students. */
  studentId?: string
  /** Class year. Missing for non-students. */
  year?: number
  /** 2-digit faculty code. Missing for non-students. */
  faculty?: string
  /** Engineering group. Only for eng_student. */
  engGroup?: string
  userType: UserType
  /** Users who signed up with this user's code. */
  invitedCount: number
  /** Points this user earned from inviting. Kept when an invitee is deleted. */
  invitePoints: number
}

/** GET /v1/admin/invite/rank: admin-only ranking of users by invitedCount. */
export interface InviterRankOutputBody {
  /** All users, across all pages. */
  total: number
  /** Users, most invited users first. Empty past the last page. */
  inviters: InviterRankRow[]
}
