import { Suspense } from 'react'

import { AdminGuard } from '@/components/authorization/admin-guard'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col [--accent:#3d090f] [--background:#160204] [--border:rgb(255_255_255/22%)] [--card:#160204] [--muted:#2c070b] [--muted-foreground:#e6c6c8] [--popover:#160204] bg-[linear-gradient(174deg,#a80e16_0%,#b5121b_45%,#8f0b12_64%,#160204_64.15%,#160204_100%)]">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pt-10 pb-12">
        <Suspense fallback={null}>
          <AdminGuard>{children}</AdminGuard>
        </Suspense>
      </main>
    </div>
  )
}
