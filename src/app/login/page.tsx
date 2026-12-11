import type { Metadata } from 'next'
import Image from 'next/image'
import { Suspense } from 'react'

import { GoogleLoginButton } from '@/features/auth/components/google-login-button'
import { LoginError } from '@/features/auth/components/login-error'

export const metadata: Metadata = {
  title: 'เข้าสู่ระบบ | Intania Music Fest 2027',
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <main className="flex flex-1 justify-center bg-[linear-gradient(to_bottom,var(--color-header)_0%,#3a0507_30%,var(--color-background)_55%)]">
      <div className="flex w-full max-w-[430px] flex-col items-center px-5 pt-40 pb-12">
        <Image
          src="/images/logo.png"
          alt="Intania Music Fest"
          width={290}
          height={166}
          priority
          className="h-auto w-[290px]"
        />

        <h1 className="mt-8 text-xl font-bold">ลงทะเบียน</h1>
        <p className="mt-3 text-sm text-muted-foreground">เฉพาะนิสิตและบุคลากรจุฬาฯ</p>

        <div className="mt-6 flex w-full flex-col gap-4">
          <GoogleLoginButton account="student" />
          <Suspense fallback={null}>
            <LoginError searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  )
}
