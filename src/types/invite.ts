/** GET /v1/me/invite: the signed-in user's invite code and invite stats. */
export interface MyInvite {
  /** The user's own invite code. */
  inviteCode: string
  /** Sign-up link with the invite code, for sharing. */
  inviteLink: string
  /** Points from friends who used the code. */
  invitePoints: number
  /** True when the user already entered someone else's code and that account still exists. */
  invited: boolean
  /** Users who used the user's code. */
  invitedCount: number
  /** Nickname of the user whose code this user entered. */
  inviterNickname?: string
}

/** POST /v1/me/invite body. */
export interface ApplyInviteBody {
  /** Another user's invite code. The backend trims and upper-cases it. */
  code: string
}

/** POST /v1/me/invite response. */
export interface ApplyInviteResult {
  /** Points the signed-in user earned. Can be 0. */
  points: number
  /** Missing when the code owner has no nickname. */
  inviterNickname?: string
}
