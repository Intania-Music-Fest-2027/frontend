import Image from 'next/image'

import { FoldedButton } from '@/components/folded-button'
import { getGoogleLoginUrl } from '@/services/api/auth'
import { GoogleAccount } from '@/types/auth'

type Props = {
  account: GoogleAccount
}

// A full page load, not next/link: the backend redirects to Google.
export function GoogleLoginButton({ account }: Props) {
  return (
    <FoldedButton href={getGoogleLoginUrl(account)} fullPageLoad>
      <span className="relative">เข้าสู่ระบบด้วยอีเมล</span>
      <Image
        src="/images/cu-logo.svg"
        alt="CU"
        width={60}
        height={30}
        className="relative shrink-0"
      />
    </FoldedButton>
  )
}
