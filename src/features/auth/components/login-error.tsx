import { Alert, AlertDescription } from '@/components/ui/alert'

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
    <Alert variant="destructive">
      <AlertDescription className="text-center">{getLoginErrorMessage(code)}</AlertDescription>
    </Alert>
  )
}
