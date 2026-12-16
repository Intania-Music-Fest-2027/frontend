import type { Metadata } from 'next'

import { BackHeader } from '@/components/back-header'
import { VinylRecord } from '@/components/vinyl-record'
import { RegisterView } from '@/features/auth/register/components/register-view'

export const metadata: Metadata = {
  title: 'ลงทะเบียน | Intania Music Fest 2027',
}

// Figma "F-02 / Register — Eng". The Google callback sends new users here with a 30-minute
// sign-up cookie.
export default function RegisterPage() {
  return (
    <main className="flex flex-1 justify-center overflow-hidden bg-[linear-gradient(to_bottom,var(--color-brand-red-dark),var(--color-primary))]">
      <div className="relative flex w-full max-w-[430px] flex-col gap-8 pt-20">
        <VinylRecord className="absolute top-[-193px] left-full h-[388px] w-[390px] -translate-x-1/2" />
        <BackHeader href="/login" backLabel="กลับไปหน้าเข้าสู่ระบบ" />
        <RegisterView />
      </div>
    </main>
  )
}
