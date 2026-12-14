import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Card, CardContent } from '@/components/ui/card'
import { ADMIN_PORTAL_ITEMS } from '@/features/admin/const'
import { DASHBOARD_CARD_CLASS } from '@/features/admin/dashboard/const'
import { cn } from '@/utils/cn'

export const metadata: Metadata = {
  title: 'แอดมิน | Intania Music Fest 2027',
}

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="w-fit bg-[#160204] px-3.5 py-1.5 text-2xl font-bold tracking-tight text-white shadow-[4px_4px_0_#ffffff]">
        Admin
      </h1>

      <section
        aria-label="Admin pages"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {ADMIN_PORTAL_ITEMS.map((item) => {
          const Icon = item.icon

          return (
            <Link key={item.href} href={item.href} className="group block">
              <Card
                className={cn(
                  DASHBOARD_CARD_CLASS,
                  'h-full py-5 transition-colors group-hover:border-white',
                )}
              >
                <CardContent className="flex h-full flex-col justify-between gap-4 px-5">
                  <div className="flex items-center justify-between">
                    <div className="flex size-10 items-center justify-center rounded-md bg-primary text-white">
                      <Icon className="size-5" />
                    </div>
                    <ArrowRight className="size-4 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-bold text-white">{item.title}</h2>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </section>
    </div>
  )
}
