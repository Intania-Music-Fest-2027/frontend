'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { ChoiceField, TextField, type ChoiceOption } from '@/components/form-fields'
import {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetHeader,
} from '@/components/ui/bottom-sheet'
import { GENDER_OPTIONS } from '@/features/auth/register/constants'
import { useUpdateMe } from '@/services/hooks/use-me'
import type { Profile } from '@/types/auth'
import { formatPhone } from '@/utils/phone'

import {
  editProfileSchema,
  getEditProfileErrorAction,
  profileToFormValues,
  toUpdateProfileBody,
  type EditProfileFormValues,
} from '../schema'

const PROFILE_GENDER_OPTIONS: readonly ChoiceOption[] = GENDER_OPTIONS.map((option) => ({
  ...option,
  className: option.value === 'lgbtq' ? 'font-display' : undefined,
}))

type Props = {
  profile: Profile
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Figma "F-06 / Profile — Edit": bottom sheet form for editing personal profile fields. */
export function EditProfileSheet({ profile, open, onOpenChange }: Props) {
  const router = useRouter()
  const updateMe = useUpdateMe()
  const [formError, setFormError] = useState<string | null>(null)

  const form = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: profileToFormValues(profile),
  })

  // Always re-sync fields from the latest saved profile whenever the sheet opens.
  useEffect(() => {
    if (open) {
      form.reset(profileToFormValues(profile))
    }
  }, [open, profile, form])

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen && updateMe.isPending) return
    setFormError(null)
    onOpenChange(nextOpen)
  }

  const onSubmit = form.handleSubmit((values) => {
    setFormError(null)
    const body = toUpdateProfileBody(values, profile)
    if (Object.keys(body).length === 0) {
      onOpenChange(false)
      return
    }

    updateMe.mutate(body, {
      onSuccess: () => {
        toast.success('บันทึกข้อมูลเรียบร้อยแล้ว')
        onOpenChange(false)
        router.refresh()
      },
      onError: (error) => {
        const action = getEditProfileErrorAction(error)
        switch (action.type) {
          case 'redirect':
            onOpenChange(false)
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
    <BottomSheet open={open} onOpenChange={handleOpenChange}>
      <BottomSheetContent preventClose={updateMe.isPending}>
        <BottomSheetHeader
          eyebrow="EDIT PROFILE"
          title="แก้ไขข้อมูลส่วนตัว"
          closeDisabled={updateMe.isPending}
        />
        <BottomSheetDescription className="sr-only">
          แก้ไขชื่อจริง นามสกุล ชื่อเล่น เบอร์โทรศัพท์ และเพศ
        </BottomSheetDescription>

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8 font-card">
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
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
            </div>

            <TextField
              control={form.control}
              name="nickname"
              label="ชื่อเล่น"
              placeholder="หมูบาว"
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
              options={PROFILE_GENDER_OPTIONS}
              className="grid-cols-2 gap-2"
            />
          </div>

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

          <div className="flex gap-3">
            <BottomSheetClose asChild>
              <button
                type="button"
                disabled={updateMe.isPending}
                className="flex h-13 flex-[144] cursor-pointer items-center justify-center border-4 border-bg-base bg-white px-4 py-2 font-card text-lg leading-[1.2] font-semibold whitespace-nowrap text-bg-base shadow-[4px_4px_0_var(--color-bg-deep)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-60"
              >
                ยกเลิก
              </button>
            </BottomSheetClose>

            <div className="flex-[194] drop-shadow-[4px_4px_0_var(--color-bg-deep)]">
              <button
                type="submit"
                disabled={updateMe.isPending}
                className="flex h-13 w-full cursor-pointer items-center justify-center bg-primary px-4 py-2 font-card text-lg leading-[1.2] font-semibold whitespace-nowrap text-white [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-bg-base disabled:opacity-70"
              >
                {updateMe.isPending ? 'กำลังบันทึก…' : 'บันทึก'}
              </button>
            </div>
          </div>
        </form>
      </BottomSheetContent>
    </BottomSheet>
  )
}
