import Image from 'next/image'

import { getLoginErrorMessage } from '../login-errors'

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// Reads searchParams, so the page must render it inside <Suspense> (Cache Components).
export async function LoginError({ searchParams }: Props) {
  const { error } = await searchParams
  const code = Array.isArray(error) ? error[0] : error
  if (!code) return null

  return (
    <p
      role="alert"
      className="flex items-center gap-2 bg-bg-base px-2 py-1 font-card text-sm leading-[1.6] font-medium text-white"
    >
      <Image src="/icons/alert-triangle.svg" alt="" width={16} height={16} className="shrink-0" />
      {getLoginErrorMessage(code)}
    </p>
  )
}
