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
      {account === 'student' ? (
        <>
          <span className="relative">เข้าสู่ระบบด้วยอีเมล</span>
          <Image
            src="/images/cu-logo.svg"
            alt="CU"
            width={52}
            height={26}
            className="relative shrink-0"
          />
        </>
      ) : (
        <>
          <span className="relative">เข้าสู่ระบบด้วย Google</span>
          <Image
            src="/images/google-logo.svg"
            alt=""
            width={26}
            height={26}
            className="relative shrink-0"
          />
        </>
      )}
    </FoldedButton>
  )
}
