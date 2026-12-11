'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldContent, FieldError, FieldLabel } from '@/components/ui/field'
import type { SignupPrefill } from '@/services/api/signup'
import { useSignup } from '@/services/hook/use-signup'

import { clearInviteRef, readInviteRef } from '../../invite-ref'
import { ENG_GROUP_OPTIONS, GENDER_OPTIONS, PDPA_TEXT, USER_TYPE_OPTIONS } from '../constants'
import { createRegisterSchema, formatPhone, toSignupBody, type RegisterFormValues } from '../schema'
import { getSignupErrorAction } from '../signup-error'
import { AccountSummary } from './account-summary'
import { ChoiceField, TextField } from './form-fields'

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
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <AccountSummary prefill={prefill} />

      <Section title="ข้อมูลส่วนตัว">
        <div className="grid grid-cols-2 gap-3">
          <TextField control={form.control} name="firstName" label="ชื่อ" autoComplete="given-name" />
          <TextField
            control={form.control}
            name="lastName"
            label="นามสกุล"
            autoComplete="family-name"
          />
        </div>
        <TextField control={form.control} name="nickname" label="ชื่อเล่น" autoComplete="nickname" />
        <TextField
          control={form.control}
          name="phone"
          label="เบอร์โทร"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="081-234-5678"
          format={formatPhone}
        />
        <ChoiceField
          control={form.control}
          name="gender"
          label="เพศ"
          options={GENDER_OPTIONS}
          className="grid-cols-4"
        />
      </Section>

      {schemaOptions.needsEngGroup && (
        <Section title="Group">
          <ChoiceField
            control={form.control}
            name="engGroup"
            label="เลือก Group ของคุณ"
            options={ENG_GROUP_OPTIONS}
            className="grid-cols-6"
          />
        </Section>
      )}

      {schemaOptions.canPickUserType && (
        <Section title="สถานะ">
          <ChoiceField
            control={form.control}
            name="userType"
            label="คุณเป็น"
            options={USER_TYPE_OPTIONS}
            className="grid-cols-3"
          />
          {userType === 'other' && (
            <TextField control={form.control} name="userTypeOther" label="โปรดระบุ" />
          )}
        </Section>
      )}

      <Section title="รหัสเชิญเพื่อน">
        <TextField
          control={form.control}
          name="inviterCode"
          label="ถ้าเพื่อนชวนมา ใส่รหัสของเพื่อนเพื่อรับ Point ทั้งคู่"
          description={invitedCode ? 'กรอกให้แล้วจากลิงก์ที่เพื่อนส่งมา' : 'ไม่มีก็เว้นว่างได้'}
          maxLength={6}
          autoCapitalize="characters"
          autoComplete="off"
          placeholder="AB12CD"
          className="font-semibold tracking-[0.3em] uppercase placeholder:tracking-[0.3em]"
        />
      </Section>

      <Controller
        control={form.control}
        name="pdpaConsent"
        render={({ field, fieldState }) => (
          <Field orientation="horizontal" data-invalid={fieldState.invalid} className="px-1">
            <Checkbox
              ref={field.ref}
              id={field.name}
              name={field.name}
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              aria-invalid={fieldState.invalid}
              className="mt-0.5 size-5"
            />
            <FieldContent>
              <FieldLabel htmlFor={field.name} className="leading-relaxed font-normal">
                {PDPA_TEXT}
              </FieldLabel>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </FieldContent>
          </Field>
        )}
      />

      {formError && (
        <Alert variant="destructive">
          <AlertDescription>{formError}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" disabled={signup.isPending} className="mt-2 h-14 text-base font-bold">
        {signup.isPending ? 'กำลังลงทะเบียน…' : 'ลงทะเบียน'}
      </Button>
    </form>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  )
}
