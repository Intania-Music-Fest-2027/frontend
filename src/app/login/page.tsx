import { ChevronLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { RibbonBanner } from '@/components/ribbon-banner'
import { VinylRecord } from '@/components/vinyl-record'
import { GoogleLoginButton } from '@/features/auth/components/google-login-button'
import { LoginError } from '@/features/auth/components/login-error'

export const metadata: Metadata = {
  title: 'เข้าสู่ระบบ | Intania Music Fest 2027',
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <main className="flex flex-1 justify-center overflow-hidden bg-[linear-gradient(to_bottom,var(--color-header)_0%,#3a0507_30%,var(--color-background)_55%)]">
      <div className="relative flex w-full max-w-[430px] flex-col items-center px-5 pb-12">
        <VinylRecord className="absolute top-0 left-1/2 w-[90%] -translate-x-1/2 -translate-y-[37%]" />

        <Link
          href="/"
          aria-label="กลับหน้าแรก"
          className="absolute top-[90px] left-5 z-10 flex size-11 items-center justify-center rounded-xl bg-white text-[#0e0102]"
        >
          <ChevronLeft className="size-5" />
        </Link>

        <Image
          src="/images/logo.png"
          alt="Intania Music Fest"
          width={290}
          height={166}
          priority
          className="relative mt-[190px] h-auto w-[290px]"
        />

        <h1 className="mt-6 -mx-5 w-[calc(100%+2.5rem)]">
          <RibbonBanner>ลงทะเบียนเข้างาน</RibbonBanner>
        </h1>
        <p className="mt-8 text-sm text-muted-foreground">เฉพาะนิสิตและบุคลากรจุฬาฯ</p>

        <div className="mt-4 flex w-full flex-col gap-4">
          <GoogleLoginButton account="student" />
          {/* Until the outsider round opens there is no button for Gmail accounts. */}
          <p className="text-center text-xs text-muted-foreground">
            จะเปิด &quot;รอบบุคคลภายนอก (Gmail)&quot; ในภายหลัง
          </p>
          <Suspense fallback={null}>
            <LoginError searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
