import Image from 'next/image'

import { getGoogleLoginUrl } from '@/services/api/auth'
import { GoogleAccount } from '@/types/auth'

type Props = {
  account: GoogleAccount
}

// A plain <a>, not next/link: the backend redirects to Google, so this must be a full page load.
export function GoogleLoginButton({ account }: Props) {
  return (
    <a
      href={getGoogleLoginUrl(account)}
      className="relative flex h-13 w-full items-center justify-center gap-4 px-4 font-card text-lg leading-tight font-semibold text-bg-base outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
    >
      {/* White shape with a folded corner and its shadow, drawn 4px past the button's edges. */}
      <Image
        src="/images/button-corner.svg"
        alt=""
        width={354}
        height={56}
        className="absolute top-0 left-0 h-[calc(100%+4px)] w-[calc(100%+4px)] max-w-none"
      />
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
    </a>
  )
}
