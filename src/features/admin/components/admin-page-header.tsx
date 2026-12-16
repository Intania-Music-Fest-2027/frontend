import Image from 'next/image'
import Link from 'next/link'

export interface AdminPageHeaderProps {
  backHref: string
  backLabel: string
  title?: string
}

export function AdminPageHeader({ backHref, backLabel, title }: AdminPageHeaderProps) {
  return (
    <header className="flex items-center gap-4">
      <Link
        href={backHref}
        aria-label={backLabel}
        className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)] transition-transform active:translate-x-0.5 active:translate-y-0.5"
      >
        <Image src="/icons/back.svg" alt="" width={24} height={24} />
      </Link>
      {title ? (
        <h1 className="w-fit bg-bg-base px-4 py-2 text-xl font-semibold tracking-[-0.01em] text-white shadow-[4px_4px_0_var(--color-brand-red-dark)] sm:text-2xl">
          {title}
        </h1>
      ) : null}
    </header>
  )
}
