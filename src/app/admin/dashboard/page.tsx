import { ChevronLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { AdminDashboardView } from '@/features/admin/dashboard/components/admin-dashboard-view'

export const metadata: Metadata = {
  title: 'Admin Dashboard',
}

export default function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/admin"
          className="inline-flex w-fit items-center gap-1 text-sm font-medium text-red-200 transition-colors hover:text-white"
        >
          <ChevronLeft className="size-4" />
          กลับไปหน้า Admin Portal
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-white">Admin Dashboard</h1>
      </div>
      <AdminDashboardView />
    </div>
  )
}
