import { Card, CardContent } from '@/components/ui/card'
import type { SignupPrefill } from '@/services/api/signup'

import { facultyName } from '../constants'

/** The Google account being registered. Students also see the details read from their email. */
export function AccountSummary({ prefill }: { prefill: SignupPrefill }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <div>
          <p className="text-xs text-muted-foreground">บัญชีที่ใช้ลงทะเบียน</p>
          <p className="mt-1 truncate font-semibold">{prefill.email}</p>
        </div>

        {prefill.studentId && (
          <dl className="grid grid-cols-3 gap-2 border-t pt-3">
            <Detail label="รหัสนิสิต" value={prefill.studentId} />
            <Detail label="ชั้นปี" value={`ปี ${prefill.year}`} />
            <Detail label="คณะ" value={prefill.faculty ? facultyName(prefill.faculty) : '-'} />
          </dl>
        )}
      </CardContent>
    </Card>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  )
}
