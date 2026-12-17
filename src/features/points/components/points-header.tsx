import Image from 'next/image'
import Link from 'next/link'

/** Top bar of the point history page: back button to Home and Thai title. */
export function PointsHeader() {
  return (
    <header className="flex items-center gap-10 border-b-2 border-bg-base px-5 py-4">
      <Link
        href="/"
        aria-label="กลับหน้าแรก"
        className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
      >
        <Image src="/icons/back.svg" alt="" width={24} height={24} />
      </Link>
      <h1 className="font-card text-2xl leading-[1.2] font-semibold whitespace-nowrap text-white min-[360px]:text-[32px]">
        ประวัติ Point
      </h1>
    </header>
  )
}
