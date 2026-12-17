import { AdminCard } from '@/features/admin/components/admin-card'

export interface NumberBoxProps {
  label: string
  value: number
  /** Uppercase English eyebrow label, e.g. "TOTAL REGISTERED". */
  tag?: string
  unit?: string
  className?: string
}

export const NumberBox = ({ label, value, tag, unit = 'คน', className }: NumberBoxProps) => {
  return (
    <AdminCard className={className} contentClassName="flex flex-col p-0">
      <div className="flex flex-col gap-3 px-5 pt-4 pb-5">
        {tag ? (
          <p className="font-display text-xs leading-[1.2] font-medium tracking-[0.2em] text-bg-base/75">
            {tag}
          </p>
        ) : null}
        <p className="flex items-end gap-2 font-display whitespace-nowrap">
          <span className="text-[44px] leading-[1.2] font-bold tracking-[-0.02em] tabular-nums text-bg-base [text-box:trim-both_cap_alphabetic] sm:text-[48px]">
            {value.toLocaleString()}
          </span>
          {unit ? (
            <span className="font-card text-base leading-normal font-medium text-brand-red-ink [text-box:trim-both_cap_alphabetic]">
              {unit}
            </span>
          ) : null}
        </p>
      </div>
      <div className="bg-bg-base px-5 py-3">
        <h3 className="font-card text-sm leading-[1.4] font-medium text-text-secondary">{label}</h3>
      </div>
    </AdminCard>
  )
}
