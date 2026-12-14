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
      {/* As in Figma: the logo takes a 24px slot in the layout and overflows to the right. */}
      <span className="relative size-6 shrink-0">
        <Image
          src="/images/cu-logo.svg"
          alt="CU"
          width={60}
          height={30}
          className="absolute top-0 left-0 max-w-none"
        />
      </span>
    </FoldedButton>
  )
}
