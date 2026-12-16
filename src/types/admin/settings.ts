export type RegistrationPhase = 'closed' | 'eng' | 'chula' | 'all'

export interface SettingsOutputBody {
  registrationPhase: RegistrationPhase
  groupRankPageOpen: boolean
  rewardPageOpen: boolean
}

export interface UpdateSettingsBody {
  registrationPhase?: RegistrationPhase | null
  groupRankPageOpen?: boolean | null
  rewardPageOpen?: boolean | null
}
