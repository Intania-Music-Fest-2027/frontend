'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { useSignupPrefill } from '@/services/hooks/use-signup'
import { isApiFailure } from '@/types/api-response'

import { RegisterCard } from './register-card'
import { RegisterForm } from './register-form'

/** Loads the account details for /register, then shows the form. */
export function RegisterView() {
  const router = useRouter()
  const prefill = useSignupPrefill()

  // No sign-up cookie, or it expired: the user has to sign in with Google again.
  const sessionExpired = isApiFailure(prefill.error) && prefill.error.code === 'UNAUTHORIZED'
  useEffect(() => {
    if (sessionExpired) router.replace('/login?error=SESSION_EXPIRED')
  }, [sessionExpired, router])

  if (prefill.isPending || sessionExpired) return <RegisterSkeleton />

  if (prefill.isError) {
    return (
      <RegisterCard>
        <div role="alert" className="flex flex-col gap-4">
          <p className="leading-[1.6] text-bg-base">โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</p>
          <button
            type="button"
            onClick={() => prefill.refetch()}
            className="h-12 bg-bg-base font-medium text-white shadow-[4px_4px_0_var(--color-primary)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
          >
            ลองใหม่
          </button>
        </div>
      </RegisterCard>
    )
  }

  return <RegisterForm prefill={prefill.data} />
}

function RegisterSkeleton() {
  return (
    <RegisterCard>
      <div className="flex animate-pulse flex-col gap-6" aria-busy="true" aria-label="กำลังโหลด">
        <div className="h-16 bg-bg-base/10" />
        <div className="h-72 bg-bg-base/10" />
        <div className="h-40 bg-bg-base/10" />
      </div>
    </RegisterCard>
  )
}
