'use client'

import Image from 'next/image'
import { Controller, type Control, type FieldPathByValue, type FieldValues } from 'react-hook-form'

import { ChoiceField, FieldMessage, TextField } from '@/components/form-fields'
import { cn } from '@/utils/cn'

export { ChoiceField, TextField }

/*
 * Register-specific form helpers; TextField and ChoiceField live in @/components/form-fields
 * so other features (like Edit Profile) can share them.
 */

/** Small heading with a rule to its right that starts each part of the form. */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <h2 className="text-sm leading-[1.6] font-medium whitespace-nowrap text-bg-base">
        {children}
      </h2>
      <span aria-hidden className="h-0.5 flex-1 bg-bg-base" />
    </div>
  )
}

type CheckboxFieldProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPathByValue<T, boolean>
  label: React.ReactNode
}

/** A boxed checkbox with a long label (the PDPA consent). */
export function CheckboxField<T extends FieldValues>({
  control,
  name,
  label,
}: CheckboxFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const messageId = `${field.name}-message`
        const error = fieldState.error?.message
        return (
          <div className="flex flex-col gap-1">
            <label
              className={cn(
                'flex cursor-pointer items-center gap-4 border-2 border-bg-base p-3',
                fieldState.invalid && 'border-brand-red-ink bg-surface-pink',
              )}
            >
              <span className="relative size-6 shrink-0">
                <input
                  ref={field.ref}
                  type="checkbox"
                  name={field.name}
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={error ? messageId : undefined}
                  className="peer size-6 cursor-pointer appearance-none border border-bg-base bg-white checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                <Image
                  src="/icons/check.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="pointer-events-none absolute top-1 left-1 hidden peer-checked:block"
                />
              </span>
              <span className="text-sm leading-[1.6] text-black">{label}</span>
            </label>
            <FieldMessage id={messageId} error={error} />
          </div>
        )
      }}
    />
  )
}
