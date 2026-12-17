import type { InvitePoints } from '@/types/admin/settings'

export const INVITER_RANK_PAGE_SIZE = 20

/** Matches backend int32 upper limit on invitePointsPatch. */
export const MAX_INVITE_POINTS = 2_147_483_647

export interface InvitePointRateRow {
  id: 'eng' | 'other'
  label: string
  description: string
  inviterKey: keyof InvitePoints
  inviteeKey: keyof InvitePoints
}

export const INVITE_POINT_RATE_ROWS: readonly InvitePointRateRow[] = [
  {
    id: 'eng',
    label: 'วิศวฯ ชวน',
    description: 'เมื่อผู้ชวนเป็นนิสิตคณะวิศวกรรมศาสตร์',
    inviterKey: 'engInviter',
    inviteeKey: 'engInvitee',
  },
  {
    id: 'other',
    label: 'คณะอื่น ๆ',
    description: 'เมื่อผู้ชวนเป็นนิสิตคณะอื่น บุคลากร ศิษย์เก่า หรือบุคคลทั่วไป',
    inviterKey: 'otherInviter',
    inviteeKey: 'otherInvitee',
  },
]
