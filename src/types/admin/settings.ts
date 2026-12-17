export type RegistrationPhase = 'closed' | 'eng' | 'chula' | 'all'

export interface InvitePoints {
  /** Points to the inviter when the inviter is an Engineering student. */
  engInviter: number
  /** Points to the new user when the inviter is an Engineering student. */
  engInvitee: number
  /** Points to the inviter when the inviter is anyone else. */
  otherInviter: number
  /** Points to the new user when the inviter is anyone else. */
  otherInvitee: number
}

export interface InvitePointsPatch {
  engInviter?: number | null
  engInvitee?: number | null
  otherInviter?: number | null
  otherInvitee?: number | null
}

export interface SettingsOutputBody {
  registrationPhase: RegistrationPhase
  groupRankPageOpen: boolean
  rewardPageOpen: boolean
  invitePoints: InvitePoints
}

export interface UpdateSettingsBody {
  registrationPhase?: RegistrationPhase | null
  groupRankPageOpen?: boolean | null
  rewardPageOpen?: boolean | null
  invitePoints?: InvitePointsPatch | null
}
