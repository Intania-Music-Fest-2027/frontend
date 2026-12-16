import { redirect } from 'next/navigation'

import { getUserFromCookie } from '@/lib/auth'

export async function AdminGuard({ children }: { children: React.ReactNode }) {
  const user = await getUserFromCookie()

  if (!user || user.role !== 'admin') {
    redirect('/login')
  }

  return <>{children}</>
}
