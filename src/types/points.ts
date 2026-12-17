/** GET /v1/me/points: the signed-in user's points, split by where they came from. */
export interface MyPoints {
  /**
   * Points the user has now. Also counts admin changes and points spent on rewards, so it is not
   * always the sum of the fields below.
   */
  total: number
  /** From friends who signed up with the user's invite code. */
  invite: number
  /** Bonus from entering a friend's invite code at sign-up. */
  invitee: number
  /** From redeem codes. */
  redeem: number
  /** From activity scans at the event. */
  activity: number
  /** Users who signed up with the user's invite code. */
  invitedCount: number
}

/**
 * Where a point transaction came from:
 * - `inviter`: a friend used your invite code
 * - `invitee`: you used a friend's code at sign-up
 * - `redeem`: a redeem code
 * - `scan`: an activity scan
 * - `redemption`: spent on a reward
 * - `admin`: changed by an admin
 */
export type PointSource = 'inviter' | 'invitee' | 'redeem' | 'scan' | 'redemption' | 'admin'

export interface PointTransaction {
  /** Point transaction id. */
  id: string
  /** Points added (positive) or taken away (negative). */
  amount: number
  /** Where the points came from. */
  source: PointSource
  /**
   * Note on the change: the activity name for scan, the admin's note for admin (shown to the user
   * as the admin wrote it), null for inviter and invitee.
   */
  reason: string | null
  /** When the points changed (RFC 3339 timestamp). */
  createdAt: string
}

/** GET /v1/me/points/history: every point change of the signed-in user, newest first. */
export interface MyPointsHistory {
  /** Every point change of the user, newest first. */
  transactions: PointTransaction[]
}
