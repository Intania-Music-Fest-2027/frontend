import Image from 'next/image'
import Link from 'next/link'

export interface AdminPageHeaderProps {
  backHref: string
  backLabel: string
  title: string
  /** Uppercase English tag shown in the slanted dark badge on the right, e.g. "DASHBOARD". */
  tag?: string
}

/** Top header bar for admin pages, matching PointsHeader + PageHeader from the main app. */
export function AdminPageHeader({ backHref, backLabel, title, tag }: AdminPageHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 border-b-2 border-bg-base pb-4">
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        <Link
          href={backHref}
          aria-label={backLabel}
          className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)] outline-offset-4 transition-transform focus-visible:outline-2 focus-visible:outline-white active:translate-x-0.5 active:translate-y-0.5"
        >
          <Image src="/icons/back.svg" alt="" width={24} height={24} />
        </Link>
        <h1 className="truncate font-card text-2xl leading-[1.2] font-semibold text-white sm:text-[32px]">
          {title}
        </h1>
      </div>

      {tag ? (
        <p className="hidden shrink-0 font-display text-sm leading-[1.2] font-bold tracking-[0.04em] whitespace-nowrap text-white min-[420px]:flex sm:text-base">
          <span
            aria-hidden
            className="w-2 bg-bg-base [clip-path:polygon(100%_0,100%_100%,0_100%)]"
          />
          <span className="flex h-11 items-center bg-bg-base px-3">{tag}</span>
        </p>
      ) : null}
    </header>
  )
}
