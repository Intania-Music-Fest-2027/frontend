import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { FoldedCard } from '@/components/folded-card'
import { VinylRecord } from '@/components/vinyl-record'
import { GoogleLoginButton } from '@/features/auth/components/google-login-button'
import { LoginError } from '@/features/auth/components/login-error'

export const metadata: Metadata = {
  title: 'เข้าสู่ระบบ | Intania Music Fest 2027',
}

// Figma "F-02 / Login — P1 Early Bird". Only the Early Bird round (Engineering students) is open,
// so its details are fixed here; later rounds will need their own content.
export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <main className="flex flex-1 justify-center overflow-hidden bg-[linear-gradient(to_bottom,var(--color-brand-red-dark),var(--color-primary))]">
      <div className="relative flex w-full max-w-[430px] flex-col gap-16 pt-20 pb-12">
        <VinylRecord className="absolute top-[-193px] left-full h-[388px] w-[390px] -translate-x-1/2" />

        <div className="relative flex w-full gap-6 px-5">
          <Link
            href="/"
            aria-label="กลับหน้าแรก"
            className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)]"
          >
            <Image src="/icons/back.svg" alt="" width={24} height={24} />
          </Link>
          <Image
            src="/images/logo.png"
            alt="Intania Music Fest"
            width={200}
            height={115}
            priority
            className="h-[115px] w-[200px] object-contain"
          />
        </div>

        <div className="relative flex flex-col gap-10 px-5">
          <FoldedCard>
            <h1 className="font-card text-2xl leading-[1.6] font-semibold tracking-[-0.01em] text-black">
              ลงทะเบียน / เข้าสู่ระบบ
            </h1>
            <div className="flex items-center gap-5 border border-bg-base bg-surface-pink pr-7 font-card leading-[1.6] text-bg-base">
              <div className="h-31 w-2 shrink-0 bg-brand-red-ink" />
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-1">
                  <p className="font-medium">Early Bird สำหรับวิศวะ</p>
                  <p className="text-sm">19-21 ธ.ค. 2569</p>
                </div>
                <hr className="border-black" />
                <p className="flex items-center gap-2 text-sm font-medium">
                  <Image
                    src="/icons/alert-circle.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                  เข้าสู่ระบบด้วยอีเมลจุฬาฯ เฉพาะนิสิตวิศวะ
                </p>
              </div>
            </div>
          </FoldedCard>

          <div className="flex flex-col items-center gap-2">
            <GoogleLoginButton account="student" />
            <Suspense fallback={null}>
              <LoginError searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  )
}
