import type { Metadata } from 'next'
import { Suspense } from 'react'

import { BackHeader } from '@/components/back-header'
import { VinylRecord } from '@/components/vinyl-record'
import { LoginContent } from '@/features/auth/components/login-content'
import { LoginError } from '@/features/auth/components/login-error'

export const metadata: Metadata = {
  title: 'Login',
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  return (
    <main className="flex flex-1 justify-center overflow-hidden bg-page">
      <div className="relative flex w-full max-w-[430px] flex-col gap-16 pt-20 pb-12">
        <VinylRecord className="absolute top-[-193px] left-full h-[388px] w-[390px] -translate-x-1/2" />

        <BackHeader href="/" backLabel="กลับหน้าแรก" />

        <LoginContent>
          <Suspense fallback={null}>
            <LoginError searchParams={searchParams} />
          </Suspense>
        </LoginContent>
      </div>
    </main>
  )
}
