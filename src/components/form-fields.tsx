'use client'

import Image from 'next/image'
import { useId, type ComponentProps } from 'react'
import { Controller, type Control, type FieldPathByValue, type FieldValues } from 'react-hook-form'

import { cn } from '@/utils/cn'

/** The line under a field: its error in red, or else its description. */
export function FieldMessage({
  id,
  error,
  description,
}: {
  id: string
  error?: string
  description?: string
}) {
  if (error) {
    return (
      <p id={id} className="flex items-center gap-2 text-sm leading-[1.6] text-brand-red-ink">
        <Image src="/icons/alert-triangle.svg" alt="" width={16} height={16} className="shrink-0" />
        {error}
      </p>
    )
  }
  if (description) {
    return (
      <p id={id} className="text-sm leading-[1.6] text-bg-base/80">
        {description}
      </p>
    )
  }
  return null
}

type InputProps = Omit<ComponentProps<'input'>, 'name' | 'value' | 'onChange' | 'onBlur' | 'id'>

type TextFieldProps<T extends FieldValues> = InputProps & {
  control: Control<T>
  name: FieldPathByValue<T, string | undefined>
  label: React.ReactNode
  description?: string
  /** Rewrites the value on every keystroke, e.g. to add dashes to a phone number. */
  format?: (value: string) => string
}

/** Controlled text input styled to match the Figma "Text Field" component. */
export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  format,
  className,
  ...inputProps
}: TextFieldProps<T>) {
  const inputId = useId()
  const messageId = `${inputId}-message`

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message
        return (
          <div className="flex flex-col gap-2">
            <label htmlFor={inputId} className="leading-[1.6] font-medium text-bg-base">
              {label}
            </label>
            <div className="flex flex-col gap-1">
              <input
                {...inputProps}
                {...field}
                id={inputId}
                value={field.value ?? ''}
                onChange={(e) => field.onChange(format ? format(e.target.value) : e.target.value)}
                aria-invalid={fieldState.invalid}
                aria-describedby={error || description ? messageId : undefined}
                className={cn(
                  'h-12 w-full min-w-0 border-2 border-bg-base bg-white px-4 leading-[1.6] text-bg-base outline-none placeholder:text-bg-base/50',
                  'focus:border-primary focus:shadow-[4px_4px_0_var(--color-bg-deep)]',
                  'aria-invalid:border-brand-red-ink aria-invalid:bg-surface-pink',
                  className,
                )}
              />
              <FieldMessage id={messageId} error={error} description={description} />
            </div>
          </div>
        )
      }}
    />
  )
}

export type ChoiceOption = { value: string; label: string; className?: string }

type ChoiceFieldProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPathByValue<T, string | undefined>
  label: React.ReactNode
  options: readonly ChoiceOption[]
  /** Grid columns and gap for the options, e.g. "grid-cols-6 gap-1". */
  className?: string
  /** Extra classes for each option, e.g. the Latin font for Group letters. */
  optionClassName?: string
}

/** Pick one option from a grid of boxes (gender, Group, user type). They are radio buttons. */
export function ChoiceField<T extends FieldValues>({
  control,
  name,
  label,
  options,
  className,
  optionClassName,
}: ChoiceFieldProps<T>) {
  const messageId = useId()

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const error = fieldState.error?.message
        return (
          <fieldset
            aria-invalid={fieldState.invalid}
            aria-describedby={error ? messageId : undefined}
            className="flex flex-col gap-2"
          >
            <legend className="mb-2 leading-[1.6] font-medium text-bg-base">{label}</legend>
            <div className={cn('grid', className)}>
              {options.map((option, i) => (
                <label
                  key={option.value}
                  className={cn(
                    'flex h-12 cursor-pointer items-center justify-center border-2 border-bg-base px-2 text-center leading-[1.6] font-medium text-bg-base select-none',
                    'has-checked:bg-bg-base has-checked:text-white has-checked:shadow-[4px_4px_0_var(--color-primary)]',
                    'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary',
                    fieldState.invalid && 'border-brand-red-ink bg-surface-pink',
                    optionClassName,
                    option.className,
                  )}
                >
                  <input
                    type="radio"
                    // Focus the first option when the form jumps to this field's error.
                    ref={i === 0 ? field.ref : undefined}
                    name={field.name}
                    value={option.value}
                    checked={field.value === option.value}
                    onChange={() => field.onChange(option.value)}
                    onBlur={field.onBlur}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              ))}
            </div>
            <FieldMessage id={messageId} error={error} />
          </fieldset>
        )
      }}
    />
  )
}
