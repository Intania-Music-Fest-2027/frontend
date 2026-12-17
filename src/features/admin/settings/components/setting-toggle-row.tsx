'use client'

import { Switch } from '@/components/ui/switch'
import { cn } from '@/utils/cn'

export interface SettingToggleRowProps {
  id: string
  title: string
  description: string
  hint?: string
  warning?: string
  checked: boolean
  disabled?: boolean
  onCheckedChange: (checked: boolean) => void
  className?: string
}

export function SettingToggleRow({
  id,
  title,
  description,
  hint,
  warning,
  checked,
  disabled,
  onCheckedChange,
  className,
}: SettingToggleRowProps) {
  return (
    <div
      className={cn('flex items-center justify-between gap-4 py-4 first:pt-1 last:pb-1', className)}
    >
      <label
        htmlFor={id}
        className={cn(
          'flex flex-1 flex-col gap-0.5',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        )}
      >
        <span className="font-card text-base font-semibold text-bg-base">{title}</span>
        <span className="font-card text-sm text-brand-red-dark">{description}</span>
        {hint ? <span className="font-card text-xs text-bg-base/60">{hint}</span> : null}
        {warning ? (
          <span className="mt-0.5 font-card text-xs font-medium text-brand-red-ink">{warning}</span>
        ) : null}
      </label>

      <Switch
        id={id}
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
        aria-label={title}
      />
    </div>
  )
}
