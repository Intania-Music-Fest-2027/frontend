import dayjs from 'dayjs'
import 'dayjs/locale/th'
import buddhistEra from 'dayjs/plugin/buddhistEra'

import type { PointSource, PointTransaction } from '@/types/points'

dayjs.extend(buddhistEra)

export type PointFilter = 'all' | 'invite' | 'activity' | 'code'

export const POINT_FILTERS: readonly { id: PointFilter; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'invite', label: 'ชวนเพื่อน' },
  { id: 'activity', label: 'กิจกรรม' },
  { id: 'code', label: 'โค้ดเพื่อน' },
]

export function matchesPointFilter(tx: PointTransaction, filter: PointFilter): boolean {
  if (filter === 'all') return true
  if (filter === 'invite') return tx.source === 'inviter'
  if (filter === 'activity') return tx.source === 'scan'
  return tx.source === 'invitee' || tx.source === 'redeem'
}

export function getTransactionCategory(source: PointSource): string {
  switch (source) {
    case 'inviter':
      return 'ชวนเพื่อน'
    case 'invitee':
    case 'redeem':
      return 'โค้ดเพื่อน'
    case 'scan':
      return 'กิจกรรม'
    case 'redemption':
      return 'แลกของรางวัล'
    case 'admin':
      return 'แอดมิน'
  }
}

export function formatTransactionTitle(tx: PointTransaction): string {
  const reason = tx.reason?.trim()

  switch (tx.source) {
    case 'inviter':
      return reason ? `ชวนเพื่อนสำเร็จ — ${reason}` : 'ชวนเพื่อนสำเร็จ'
    case 'invitee':
      return reason ? `กรอกโค้ดเพื่อน — ${reason}` : 'กรอกโค้ดเพื่อน'
    case 'redeem':
      return reason ? `กรอกโค้ด — ${reason}` : 'กรอกโค้ด'
    case 'scan':
      return reason ? `ร่วมกิจกรรม ${reason}` : 'ร่วมกิจกรรม'
    case 'redemption':
      return reason ? `แลกของรางวัล — ${reason}` : 'แลกของรางวัล'
    case 'admin':
      return reason || 'ปรับ Point โดยแอดมิน'
  }
}

/** Formats an RFC 3339 timestamp in Thai Buddhist Era, e.g. "12 ม.ค. 2570 · 09:15". */
export function formatTransactionDate(isoDate: string): string {
  const parsed = dayjs(isoDate)
  if (!parsed.isValid()) return isoDate
  return parsed.locale('th').format('D MMM BBBB · HH:mm')
}
