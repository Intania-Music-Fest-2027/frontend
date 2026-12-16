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
