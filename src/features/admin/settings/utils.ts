import type { RegistrationPhase } from '@/types/admin/settings'

import type { RegistrationRoundKey } from './const'

/**
 * Backend registration phases are cumulative:
 * closed -> eng -> chula -> all (each phase includes the ones before it).
 */
export function isRoundOpen(phase: RegistrationPhase, round: RegistrationRoundKey): boolean {
  switch (round) {
    case 'eng':
      return phase !== 'closed'
    case 'chula':
      return phase === 'chula' || phase === 'all'
    case 'all':
      return phase === 'all'
  }
}

export function nextRegistrationPhase(
  round: RegistrationRoundKey,
  enabled: boolean,
): RegistrationPhase {
  switch (round) {
    case 'eng':
      return enabled ? 'eng' : 'closed'
    case 'chula':
      return enabled ? 'chula' : 'eng'
    case 'all':
      return enabled ? 'all' : 'chula'
  }
}
