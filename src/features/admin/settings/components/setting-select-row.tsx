'use client'

import { ChevronDown } from 'lucide-react'

import { cn } from '@/utils/cn'

export interface SettingSelectOption<T extends string> {
  value: T
  label: string
  description?: string
}

export interface SettingSelectRowProps<T extends string> {
  id: string
  title: string
  options: readonly SettingSelectOption<T>[]
  value: T
  disabled?: boolean
  onValueChange: (value: T) => void
  className?: string
}

export function SettingSelectRow<T extends string>({
  id,
  title,
  options,
  value,
  disabled,
  onValueChange,
  className,
}: SettingSelectRowProps<T>) {
  const selected = options.find((option) => option.value === value)
  const descriptionId = `${id}-description`

  return (
    <div className={cn('flex flex-col gap-2 py-4 first:pt-1 last:pb-1', className)}>
      <label htmlFor={id} className="font-card text-base font-semibold text-bg-base">
        {title}
      </label>

      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          aria-describedby={selected?.description ? descriptionId : undefined}
          onChange={(event) => onValueChange(event.target.value as T)}
          className="h-11 w-full cursor-pointer appearance-none border border-bg-base bg-white pr-10 pl-3 font-card text-base text-bg-base outline-none focus-visible:ring-2 focus-visible:ring-brand-red-ink focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-bg-base"
          aria-hidden="true"
        />
      </div>

      {selected?.description ? (
        <p id={descriptionId} className="font-card text-sm text-brand-red-dark">
          {selected.description}
        </p>
      ) : null}
    </div>
  )
}
