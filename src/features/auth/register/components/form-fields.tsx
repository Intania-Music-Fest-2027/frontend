'use client'

import type { ComponentProps } from 'react'
import { Controller, type Control, type FieldPathByValue, type FieldValues } from 'react-hook-form'

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/utils/cn'

/*
 * shadcn's Field + react-hook-form's Controller, following https://ui.shadcn.com/docs/forms/react-hook-form.
 * Each wrapper renders the label, the input and its error, so the form only lists its fields.
 */

type InputProps = Omit<ComponentProps<typeof Input>, 'name' | 'value' | 'onChange' | 'onBlur'>

type TextFieldProps<T extends FieldValues> = InputProps & {
  control: Control<T>
  name: FieldPathByValue<T, string | undefined>
  label: string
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
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          <Input
            {...inputProps}
            {...field}
            id={field.name}
            value={field.value ?? ''}
            onChange={(e) => field.onChange(format ? format(e.target.value) : e.target.value)}
            aria-invalid={fieldState.invalid}
            className={cn('h-11', className)}
          />
          {fieldState.invalid ? (
            <FieldError errors={[fieldState.error]} />
          ) : (
            description && <FieldDescription>{description}</FieldDescription>
          )}
        </Field>
      )}
    />
  )
}

type ChoiceOption = { value: string; label: string }

type ChoiceFieldProps<T extends FieldValues> = {
  control: Control<T>
  name: FieldPathByValue<T, string | undefined>
  label: string
  options: readonly ChoiceOption[]
  /** Grid columns for the options, e.g. "grid-cols-4". */
  className?: string
}

/** Pick one option from a row of buttons (gender, Group, user type). */
export function ChoiceField<T extends FieldValues>({
  control,
  name,
  label,
  options,
  className,
}: ChoiceFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FieldSet data-invalid={fieldState.invalid} className="gap-0">
          <FieldLegend variant="label" className={cn(fieldState.invalid && 'text-destructive')}>
            {label}
          </FieldLegend>
          <ToggleGroup
            type="single"
            variant="outline"
            value={field.value ?? ''}
            // Radix sends '' when the selected item is clicked again; keep the current choice.
            onValueChange={(value) => value && field.onChange(value)}
            aria-label={label}
            aria-invalid={fieldState.invalid}
            className={cn('grid w-full', className)}
          >
            {options.map((option) => (
              <ToggleGroupItem
                key={option.value}
                value={option.value}
                className="h-11 w-full data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
              >
                {option.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {fieldState.invalid && <FieldError errors={[fieldState.error]} className="mt-2" />}
        </FieldSet>
      )}
    />
  )
}
