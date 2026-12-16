import { AdminCard } from '@/features/admin/components/admin-card'

export interface NumberBoxProps {
  label: string
  value: number
  className?: string
}

export const NumberBox = ({ label, value, className }: NumberBoxProps) => {
  return (
    <AdminCard className={className} contentClassName="p-4 sm:p-5">
      <div className="flex items-stretch gap-4 border border-bg-base bg-surface-pink pr-4">
        <div className="w-2 shrink-0 bg-brand-red-ink" aria-hidden="true" />
        <div className="flex flex-col gap-0.5 py-3">
          <p className="text-3xl leading-tight font-semibold tracking-tight tabular-nums text-bg-base">
            {value.toLocaleString()}
          </p>
          <h3 className="text-sm font-medium text-bg-base/75">{label}</h3>
        </div>
      </div>
    </AdminCard>
  )
}
