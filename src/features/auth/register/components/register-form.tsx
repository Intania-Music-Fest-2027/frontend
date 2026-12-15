'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'

import { FoldedSubmitButton } from '@/components/folded-button'
import { useSignup } from '@/services/hooks/use-signup'

import { clearInviteRef, readInviteRef } from '../../invite-ref'
import { ENG_GROUP_OPTIONS, GENDER_OPTIONS, PDPA_TEXT, USER_TYPE_OPTIONS } from '../constants'
import { createRegisterSchema, formatPhone, toSignupBody, type RegisterFormValues } from '../schema'
import { getSignupErrorAction } from '../signup-error'
import { AccountSummary } from './account-summary'
import { CheckboxField, ChoiceField, SectionHeading, TextField } from './form-fields'
import { RegisterCard } from './register-card'
import { SignupPrefill } from '@/types/auth'

/** Figma "F-02 / Register — Eng": the sign-up form, with the submit button in a dark panel. */
export function RegisterForm({ prefill }: { prefill: SignupPrefill }) {
  const router = useRouter()
  const signup = useSignup()
  const [formError, setFormError] = useState<string | null>(null)
  // Set when the user arrived from a friend's invite link (/web/register?ref=CODE).
  const [invitedCode] = useState(readInviteRef)

  // Which sections the form shows depends on the account: Group for Engineering students,
  // user type for everyone who is not a student.
  const schemaOptions = {
    needsEngGroup: prefill.userType === 'eng_student',
    canPickUserType: prefill.canPickUserType,
  }

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(createRegisterSchema(schemaOptions)),
    defaultValues: {
      firstName: '',
      lastName: '',
      nickname: '',
      phone: '',
      inviterCode: invitedCode,
      pdpaConsent: false,
      // @chula.ac.th accounts are most likely staff, so start with that selected.
      userType: prefill.userType === 'chula_staff' ? 'chula_staff' : undefined,
    },
  })
  const userType = useWatch({ control: form.control, name: 'userType' })

  const onSubmit = form.handleSubmit((values) => {
    setFormError(null)
    signup.mutate(toSignupBody(values, schemaOptions), {
      onSuccess: () => {
        clearInviteRef()
        toast.success('ลงทะเบียนสำเร็จ!')
        router.replace('/')
      },
      onError: (error) => {
        const action = getSignupErrorAction(error)
        switch (action.type) {
          case 'redirect':
            router.replace(`/login?error=${action.loginError}`)
            break
          case 'fields':
            action.errors.forEach(({ field, message }, i) =>
              form.setError(field, { message }, { shouldFocus: i === 0 }),
            )
            break
          case 'form':
            setFormError(action.message)
            break
        }
      },
    })
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-1 flex-col">
      <RegisterCard>
        <div className="flex flex-col gap-6">
          <AccountSummary prefill={prefill} />

          <section className="flex flex-col gap-4">
            <SectionHeading>ข้อมูลส่วนตัว</SectionHeading>
            <div className="flex flex-col gap-3">
              <TextField
                control={form.control}
                name="firstName"
                label="ชื่อจริง"
                placeholder="อินทาเนีย"
                autoComplete="given-name"
              />
              <TextField
                control={form.control}
                name="lastName"
                label="นามสกุล"
                placeholder="มิวสิค"
                autoComplete="family-name"
              />
              <TextField
                control={form.control}
                name="nickname"
                label="ชื่อเล่น"
                placeholder="เฟส"
                autoComplete="nickname"
              />
              <TextField
                control={form.control}
                name="phone"
                label="เบอร์โทรศัพท์"
                description="รูปแบบ xxx-xxx-xxxx"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="067-123-4589"
                format={formatPhone}
              />
              <ChoiceField
                control={form.control}
                name="gender"
                label="เพศ"
                options={GENDER_OPTIONS}
                className="grid-cols-2 gap-2"
              />
            </div>
          </section>

          {schemaOptions.needsEngGroup && (
            <section className="flex flex-col gap-4">
              <SectionHeading>กรุ๊ปของคุณ</SectionHeading>
              <ChoiceField
                control={form.control}
                name="engGroup"
                label={<span className="font-display">Group</span>}
                options={ENG_GROUP_OPTIONS}
                className="grid-cols-6 gap-1"
                optionClassName="px-0 font-display"
              />
            </section>
          )}

          {schemaOptions.canPickUserType && (
            <section className="flex flex-col gap-4">
              <SectionHeading>สถานะ</SectionHeading>
              <div className="flex flex-col gap-3">
                <ChoiceField
                  control={form.control}
                  name="userType"
                  label="คุณเป็น"
                  options={USER_TYPE_OPTIONS}
                  className="gap-2"
                />
                {userType === 'other' && (
                  <TextField control={form.control} name="userTypeOther" label="โปรดระบุ" />
                )}
              </div>
            </section>
          )}

          <section className="flex flex-col gap-4">
            <SectionHeading>รหัสชวนเพื่อน</SectionHeading>
            <TextField
              control={form.control}
              name="inviterCode"
              label={
                <>
                  <span className="font-display">Invitation Code</span>{' '}
                  <span className="text-bg-base/50">(ไม่บังคับ)</span>
                </>
              }
              description={invitedCode ? 'กรอกให้แล้วจากลิงก์ที่เพื่อนส่งมา' : 'ใส่รหัสเพื่อรับ Point ทั้งคู่'}
              maxLength={6}
              autoCapitalize="characters"
              autoComplete="off"
              placeholder="AB12CD"
              className="tracking-[0.24em] uppercase"
            />
          </section>

          <CheckboxField control={form.control} name="pdpaConsent" label={PDPA_TEXT} />

          {formError && (
            <p
              role="alert"
              className="flex items-center gap-2 border-2 border-brand-red-ink bg-surface-pink p-3 text-sm leading-[1.6] text-brand-red-ink"
            >
              <Image
                src="/icons/alert-triangle.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
              {formError}
            </p>
          )}
        </div>
      </RegisterCard>

      {/* Dark panel with a slanted top edge at the end of the page. */}
      <div className="relative mt-auto">
        <div className="h-7 bg-bg-base [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
        <div className="-mt-px bg-bg-base px-5 pt-6 pb-14">
          <FoldedSubmitButton variant="red" disabled={signup.isPending}>
            <span className="relative">{signup.isPending ? 'กำลังลงทะเบียน…' : 'ลงทะเบียน'}</span>
            <Image
              src="/icons/login-white.svg"
              alt=""
              width={24}
              height={24}
              className="relative"
            />
          </FoldedSubmitButton>
        </div>
      </div>
    </form>
  )
}
