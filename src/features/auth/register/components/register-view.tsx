'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useSignupPrefill } from '@/services/hooks/use-signup'
import { isApiFailure } from '@/types/api-response'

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
      <Alert variant="destructive" className="gap-3">
        <AlertDescription>โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</AlertDescription>
        <Button variant="outline" onClick={() => prefill.refetch()}>
          ลองใหม่
        </Button>
      </Alert>
    )
  }

  return <RegisterForm prefill={prefill.data} />
}

function RegisterSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="กำลังโหลด">
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-80 rounded-xl" />
      <Skeleton className="h-40 rounded-xl" />
    </div>
  )
}
