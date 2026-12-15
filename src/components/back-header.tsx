import Image from 'next/image'
import Link from 'next/link'

type Props = {
  href: string
  /** What the back button does, for screen readers, e.g. "กลับหน้าแรก". */
  backLabel: string
}

/** Back button and the festival logo at the top of the login and register pages. */
export function BackHeader({ href, backLabel }: Props) {
  return (
    <div className="relative flex w-full gap-6 px-5">
      <Link
        href={href}
        aria-label={backLabel}
        className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)]"
      >
        <Image src="/icons/back.svg" alt="" width={24} height={24} />
      </Link>
      <Image
        src="/images/logo.png"
        alt="Intania Music Fest"
        width={200}
        height={115}
        priority
        className="h-[115px] w-[200px] object-contain"
      />
    </div>
  )
}
