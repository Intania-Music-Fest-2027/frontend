import type { LucideIcon } from 'lucide-react'

import { AdminCard } from '@/features/admin/components/admin-card'
import { ADMIN_DASHED_DIVIDER_CLASS } from '@/features/admin/const'

export interface SettingSectionCardProps {
  title: string
  tag?: string
  icon: LucideIcon
  banner?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function SettingSectionCard({
  title,
  tag,
  icon: Icon,
  banner,
  children,
  className,
}: SettingSectionCardProps) {
  return (
    <AdminCard as="section" className={className} contentClassName="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center bg-brand-red-ink text-white [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
              <Icon className="size-5" />
            </div>
            <h2 className="font-card text-xl leading-[1.2] font-semibold text-bg-base">{title}</h2>
          </div>
          {tag ? (
            <span className="bg-bg-base px-2 py-1 font-display text-xs leading-[1.2] font-bold tracking-[0.06em] text-white">
              {tag}
            </span>
          ) : null}
        </div>
        <hr className={ADMIN_DASHED_DIVIDER_CLASS} />
        {banner}
      </div>

      <div className="flex flex-col divide-y divide-bg-base/15">{children}</div>
    </AdminCard>
  )
}
