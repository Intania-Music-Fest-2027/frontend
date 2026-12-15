'use client'

import { cn } from 'cn'
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

const Toaster = ({ style, toastOptions, ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-[#16a34a]" />,
        info: <InfoIcon className="size-4 text-[#2563eb]" />,
        warning: <TriangleAlertIcon className="size-4 text-[#e0a100]" />,
        error: <OctagonXIcon className="size-4 text-brand-red-ink" />,
        loading: <Loader2Icon className="size-4 animate-spin text-bg-base" />,
      }}
      style={
        {
          '--normal-bg': '#ffffff',
          '--normal-text': 'var(--color-bg-base)',
          '--normal-border': 'var(--color-bg-base)',
          '--success-bg': '#ffffff',
          '--success-text': 'var(--color-bg-base)',
          '--success-border': '#16a34a',
          '--error-bg': 'var(--color-surface-pink)',
          '--error-text': 'var(--color-bg-base)',
          '--error-border': 'var(--color-brand-red-ink)',
          '--warning-bg': '#ffffff',
          '--warning-text': 'var(--color-bg-base)',
          '--warning-border': '#e0a100',
          '--info-bg': '#ffffff',
          '--info-text': 'var(--color-bg-base)',
          '--info-border': '#2563eb',
          '--border-radius': '0px',
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          toast: cn(
            'cn-toast rounded-none! border-2! font-card! shadow-[4px_4px_0_var(--color-bg-deep)]!',
            toastOptions?.classNames?.toast,
          ),
          title: cn('text-sm! font-semibold! text-bg-base!', toastOptions?.classNames?.title),
          description: cn('text-xs! text-bg-base/75!', toastOptions?.classNames?.description),
          success: cn(
            'border-[#16a34a]! bg-white! text-bg-base!',
            toastOptions?.classNames?.success,
          ),
          error: cn(
            'border-brand-red-ink! bg-surface-pink! text-bg-base!',
            toastOptions?.classNames?.error,
          ),
          warning: cn(
            'border-[#e0a100]! bg-white! text-bg-base!',
            toastOptions?.classNames?.warning,
          ),
          info: cn('border-[#2563eb]! bg-white! text-bg-base!', toastOptions?.classNames?.info),
          loading: cn('border-bg-base! bg-white! text-bg-base!', toastOptions?.classNames?.loading),
          actionButton: cn(
            'rounded-none! bg-bg-base! font-semibold! text-white!',
            toastOptions?.classNames?.actionButton,
          ),
          cancelButton: cn(
            'rounded-none! border! border-bg-base! bg-surface-pink! text-bg-base!',
            toastOptions?.classNames?.cancelButton,
          ),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
