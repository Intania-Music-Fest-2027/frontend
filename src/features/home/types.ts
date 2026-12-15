/** Points shown on the member home page. */
export type PointSummary = {
  total: number
  /** From friends who signed up with the user's code. */
  invite: number
  /** From activity scans at the event. */
  activity: number
  /** From signing up with a friend's code. */
  code: number
  /** Friends who signed up with the user's code. */
  invitedCount: number
}
