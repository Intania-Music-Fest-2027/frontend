import { redirect } from 'next/navigation'

import { getUserFromCookie } from '@/lib/auth'

export const instant = false

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getUserFromCookie()

  if (!user || user.role !== 'admin') {
    redirect('/login')
  }

  return (
    <div className="flex min-h-full flex-1 flex-col [--accent:#5e1b23] [--background:#240408] [--border:rgb(255_200_205/16%)] [--card:#380e13] [--muted:#4d161d] [--muted-foreground:#e3c2c5] [--popover:#380e13] bg-[radial-gradient(ellipse_90%_50%_at_50%_-10%,rgba(216,20,28,0.55),transparent_70%),linear-gradient(180deg,#9c1920_0%,#5c0c12_34%,#36070c_72%,#240408_100%)]">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pt-10 pb-12">
        {children}
      </main>
    </div>
  )
}
