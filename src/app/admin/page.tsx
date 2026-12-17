import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { AdminGuard } from '@/components/authorization/admin-guard'
import { AdminCard } from '@/features/admin/components/admin-card'
import { AdminPageHeader } from '@/features/admin/components/admin-page-header'
import { ADMIN_PORTAL_ITEMS } from '@/features/admin/const'

export const metadata: Metadata = {
  title: 'Admin Portal',
}

export default function AdminPage() {
  return (
    <AdminGuard>
      <div className="flex flex-col gap-8">
        <AdminPageHeader
          backHref="/profile"
          backLabel="กลับไปหน้าโปรไฟล์"
          title="แอดมินพอร์ทัล"
          tag="ADMIN"
        />

        <section aria-label="เมนูจัดการ" className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <h2 className="bg-bg-base px-2.5 py-1 font-card text-sm leading-[1.2] font-semibold text-white">
              เมนูจัดการ
            </h2>
            <span className="h-0.5 flex-1 bg-bg-base" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ADMIN_PORTAL_ITEMS.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group block outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <AdminCard
                    className="h-full transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                    contentClassName="flex h-full flex-col justify-between p-0"
                  >
                    <div className="flex flex-col gap-4 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex size-12 shrink-0 items-center justify-center bg-brand-red-ink text-white [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]">
                          <Icon className="size-6" />
                        </div>
                        <span className="bg-bg-base px-2 py-1 font-display text-xs leading-[1.2] font-bold tracking-[0.06em] text-white">
                          {item.tag}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <h3 className="font-card text-xl leading-[1.3] font-semibold text-bg-base">
                          {item.title}
                        </h3>
                        <p className="font-card text-sm leading-[1.6] text-brand-red-dark">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between bg-bg-base px-5 py-3 text-white transition-colors group-hover:bg-bg-deep">
                      <span className="font-card text-sm leading-[1.2] font-medium text-text-secondary group-hover:text-white">
                        เปิดหน้าจัดการ
                      </span>
                      <Image
                        src="/icons/chevron-right-white.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </div>
                  </AdminCard>
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </AdminGuard>
  )
}
