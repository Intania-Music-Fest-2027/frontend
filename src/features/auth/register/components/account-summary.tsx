import { cn } from '@/utils/cn'

import { facultyName } from '../constants'
import { SignupPrefill } from '@/types/auth'

/**
 * What we already know about the account. Students see the details read from their student ID
 * (boxes that share their borders, as in Figma); everyone else sees the Google account's email.
 */
export function AccountSummary({ prefill }: { prefill: SignupPrefill }) {
  if (!prefill.studentId) {
    return (
      <dl>
        <Detail label="บัญชีที่ใช้ลงทะเบียน" value={prefill.email} className="border-2 py-2" />
      </dl>
    )
  }

  return (
    <dl className="flex">
      <Detail label="รหัสนิสิต" value={prefill.studentId} className="border-2" />
      <Detail label="ชั้นปี" value={`ปี ${prefill.year}`} className="border-y-2" />
      <Detail
        label="คณะ"
        value={prefill.faculty ? facultyName(prefill.faculty) : '-'}
        className="min-w-0 flex-1 border-2 py-2"
      />
    </dl>
  )
}

function Detail({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div
      className={cn(
        'flex flex-col justify-center border-bg-base px-2 py-1 leading-[1.6] text-bg-base min-[390px]:px-3',
        className,
      )}
    >
      <dt className="text-sm font-light">{label}</dt>
      <dd className="truncate font-medium">{value}</dd>
    </div>
  )
}
