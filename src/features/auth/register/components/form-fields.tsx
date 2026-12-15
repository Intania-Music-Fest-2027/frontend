'use client'

import Image from 'next/image'
import type { ComponentProps } from 'react'
import { Controller, type Control, type FieldPathByValue, type FieldValues } from 'react-hook-form'

import { cn } from '@/utils/cn'

/*
 * Form fields from the Figma redesign ("Text Field" and "Checkbox" components), wired to
 * react-hook-form's Controller. Each one renders its label, input and error message.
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

/** The line under a field: its error in red, or else its description. */
function FieldMessage({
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

export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  format,
  className,
  ...inputProps
}: TextFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const messageId = `${field.name}-message`
        const error = fieldState.error?.message
        return (
          <div className="flex flex-col gap-2">
            <label htmlFor={field.name} className="leading-[1.6] font-medium text-bg-base">
              {label}
            </label>
            <div className="flex flex-col gap-1">
              <input
                {...inputProps}
                {...field}
                id={field.name}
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

type ChoiceOption = { value: string; label: string }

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
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const messageId = `${field.name}-message`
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
