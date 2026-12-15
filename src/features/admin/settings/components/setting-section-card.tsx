import type { LucideIcon } from 'lucide-react'

import { AdminCard } from '@/features/admin/components/admin-card'

export interface SettingSectionCardProps {
  title: string
  icon: LucideIcon
  banner?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function SettingSectionCard({
  title,
  icon: Icon,
  banner,
  children,
  className,
}: SettingSectionCardProps) {
  return (
    <AdminCard as="section" className={className} contentClassName="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center border border-bg-base bg-surface-pink text-brand-red-ink">
            <Icon className="size-4.5" />
          </div>
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-black">{title}</h2>
          <div className="h-[2px] flex-1 bg-bg-base" aria-hidden="true" />
        </div>
        {banner}
      </div>

      <div className="flex flex-col divide-y divide-bg-base/15">{children}</div>
    </AdminCard>
  )
}
