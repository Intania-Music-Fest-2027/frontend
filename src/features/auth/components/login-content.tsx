'use client'

import Image from 'next/image'
import type { ReactNode } from 'react'

import { FoldedCard } from '@/components/folded-card'
import { useSettings } from '@/services/hooks/use-admin'
import type { RegistrationPhase } from '@/types/admin/settings'

import { GoogleLoginButton } from './google-login-button'

type PhaseContent = {
  title: string
  subtitle: string
  notice: string
  showOtherLogin?: boolean
}

const PHASE_CONTENT: Record<RegistrationPhase, PhaseContent> = {
  closed: {
    title: 'ปิดการลงทะเบียนชั่วคราว',
    subtitle: 'ยังไม่เปิดรับลงทะเบียนในขณะนี้',
    notice: 'ผู้ที่ลงทะเบียนแล้วสามารถเข้าสู่ระบบได้ตามปกติ',
    showOtherLogin: true,
  },
  eng: {
    title: 'Early Bird สำหรับวิศวะ',
    subtitle: '4 ม.ค. 2570 เป็นต้นไป',
    notice: 'เข้าสู่ระบบด้วยอีเมลจุฬาฯ เฉพาะนิสิตวิศวะ',
  },
  chula: {
    title: 'Regular สำหรับนิสิตจุฬาฯ',
    subtitle: '5 ม.ค. 2570 เป็นต้นไป',
    notice: 'เข้าสู่ระบบด้วยอีเมลจุฬาฯ',
  },
  all: {
    title: 'รอบบุคลากร ศิษย์เก่า และบุคคลทั่วไป',
    subtitle: 'เปิดลงทะเบียนทุกรอบแล้ว',
    notice: 'นิสิตจุฬาฯ ใช้อีเมลจุฬาฯ ส่วนบุคลากร ศิษย์เก่า และบุคคลทั่วไปใช้ Google',
    showOtherLogin: true,
  },
}

type Props = {
  children?: ReactNode
}

export function LoginContent({ children }: Props) {
  const { data, isError } = useSettings()
  const phase: RegistrationPhase | null = data?.registrationPhase ?? (isError ? 'eng' : null)
  const content = phase ? PHASE_CONTENT[phase] : null

  return (
    <div className="relative flex flex-col gap-10 px-5">
      <FoldedCard>
        <h1 className="font-card text-2xl leading-[1.6] font-semibold tracking-[-0.01em] text-black">
          ลงทะเบียน / เข้าสู่ระบบ
        </h1>
        <div className="flex items-center gap-5 border border-bg-base bg-surface-pink pr-7 font-card leading-[1.6] text-bg-base">
          <div className="min-h-31 w-2 shrink-0 self-stretch bg-brand-red-ink" />
          {content ? (
            <div className="flex flex-1 flex-col gap-2 py-3">
              <div className="flex flex-col gap-1">
                <p className="font-medium">{content.title}</p>
                <p className="text-sm">{content.subtitle}</p>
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
                {content.notice}
              </p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col gap-2 py-3" aria-busy="true" />
          )}
        </div>
      </FoldedCard>

      <div className="flex flex-col items-center gap-2">
        {content && (
          <div className="flex w-full flex-col gap-3">
            <GoogleLoginButton account="student" />
            {content.showOtherLogin && <GoogleLoginButton account="other" />}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}
