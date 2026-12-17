import { facultyName, USER_TYPE_OPTIONS } from '@/features/auth/register/constants'
import type { InviterRankRow } from '@/types/admin/invite'
import type { InvitePoints } from '@/types/admin/settings'

import { MAX_INVITE_POINTS } from './const'

export type InvitePointsDraft = Record<keyof InvitePoints, string>

export function toInvitePointsDraft(points: InvitePoints): InvitePointsDraft {
  return {
    engInviter: String(points.engInviter),
    engInvitee: String(points.engInvitee),
    otherInviter: String(points.otherInviter),
    otherInvitee: String(points.otherInvitee),
  }
}

/** Parses a non-negative int32 string, or returns null when invalid. */
export function parsePointInput(raw: string): number | null {
  const trimmed = raw.trim()
  if (!/^\d+$/.test(trimmed)) return null
  const value = Number(trimmed)
  if (!Number.isSafeInteger(value) || value < 0 || value > MAX_INVITE_POINTS) return null
  return value
}

export function parseInvitePointsDraft(draft: InvitePointsDraft): InvitePoints | null {
  const engInviter = parsePointInput(draft.engInviter)
  const engInvitee = parsePointInput(draft.engInvitee)
  const otherInviter = parsePointInput(draft.otherInviter)
  const otherInvitee = parsePointInput(draft.otherInvitee)

  if (
    engInviter === null ||
    engInvitee === null ||
    otherInviter === null ||
    otherInvitee === null
  ) {
    return null
  }

  return { engInviter, engInvitee, otherInviter, otherInvitee }
}

/** Formats secondary academic/role info for an inviter ranking row. */
export function formatInviterSubtitle(row: InviterRankRow): string {
  const parts: string[] = []

  if (row.studentId) {
    parts.push(row.studentId)
  }

  if (row.faculty) {
    parts.push(row.year ? `${facultyName(row.faculty)} ปี ${row.year}` : facultyName(row.faculty))
  } else {
    const label =
      row.userType === 'eng_student'
        ? 'นิสิตวิศวฯ'
        : row.userType === 'chula_student'
          ? 'นิสิตจุฬาฯ'
          : (USER_TYPE_OPTIONS.find((option) => option.value === row.userType)?.label ?? 'บุคคลทั่วไป')
    parts.push(label)
  }

  return parts.join(' · ')
}
