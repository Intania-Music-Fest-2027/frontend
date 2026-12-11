import type { Metadata } from 'next'

import { RegisterView } from '@/features/auth/register/components/register-view'

export const metadata: Metadata = {
  title: 'ลงทะเบียน | Intania Music Fest 2027',
}

// The Google callback sends new users here with a 30-minute sign-up cookie.
export default function RegisterPage() {
  return (
    <main className="flex flex-1 justify-center bg-[linear-gradient(to_bottom,var(--color-header)_0%,#3a0507_18%,var(--color-background)_40%)]">
      <div className="flex w-full max-w-[430px] flex-col px-5 pt-10 pb-12">
        <h1 className="text-2xl font-bold">ลงทะเบียน</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">กรอกข้อมูลอีกนิด ก็พร้อมเข้างานแล้ว</p>
        <RegisterView />
      </div>
    </main>
  )
}
