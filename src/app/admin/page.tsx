import type { Metadata } from 'next'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'แอดมิน | Intania Music Fest 2027',
}

export default function AdminPage() {
  return (
    <div className="flex flex-1 justify-end p-4">
      <Button
        asChild
        variant="secondary"
        className="rounded-sm border-2 border-white bg-white px-5 font-bold text-[#160204] shadow-[4px_4px_0_#160204] hover:bg-white/90"
      >
        <Link href="/admin/dashboard">Dashboard</Link>
      </Button>
    </div>
  )
}
