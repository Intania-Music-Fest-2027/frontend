import Image from 'next/image'

import { Button } from '@/components/ui/button'
import { getGoogleLoginUrl } from '@/services/api/auth'
import { GoogleAccount } from '@/types/auth'

type Props = {
  account: GoogleAccount
}

// A plain <a>, not next/link: the backend redirects to Google, so this must be a full page load.
export function GoogleLoginButton({ account }: Props) {
  return (
    <Button asChild variant="secondary" className="h-14 w-full gap-2 text-base font-semibold">
      <a href={getGoogleLoginUrl(account)}>
        เข้าสู่ระบบด้วยบัญชี
        <Image src="/images/cu-logo.png" alt="CU" width={40} height={26} />
      </a>
    </Button>
  )
}
