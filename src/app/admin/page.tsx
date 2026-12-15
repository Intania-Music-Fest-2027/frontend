import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import {
  ADMIN_CARD_SURFACE_CLASS,
  ADMIN_CARD_WRAPPER_CLASS,
  ADMIN_PORTAL_ITEMS,
} from '@/features/admin/const'
import { cn } from '@/utils/cn'

export const metadata: Metadata = {
  title: 'แอดมิน | Intania Music Fest 2027',
}

export default function AdminPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="flex items-center gap-4">
        <Link
          href="/"
          aria-label="กลับหน้าแรก"
          className="flex size-13 shrink-0 items-center justify-center bg-bg-base shadow-[4px_4px_0_var(--color-brand-red-dark)] transition-transform active:translate-x-0.5 active:translate-y-0.5"
        >
          <Image src="/icons/back.svg" alt="" width={24} height={24} />
        </Link>
      </header>

      <div className={ADMIN_CARD_WRAPPER_CLASS}>
        <section
          className={cn(ADMIN_CARD_SURFACE_CLASS, 'flex flex-col gap-6 px-5 pt-6 pb-8 sm:px-6')}
        >
          <h1 className="text-2xl leading-[1.6] font-semibold tracking-[-0.01em] text-black">
            Admin Portal
          </h1>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-bg-base">เมนูจัดการ</span>
              <span className="h-[2px] flex-1 bg-bg-base" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ADMIN_PORTAL_ITEMS.map((item) => {
                const Icon = item.icon

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between gap-4 border-2 border-bg-base bg-white p-4 text-bg-base transition-all duration-150 hover:bg-bg-base hover:text-white hover:shadow-[4px_4px_0_var(--color-primary)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center border border-bg-base bg-surface-pink text-brand-red-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <Icon className="size-5" />
                      </div>
                      <ArrowRight className="size-5 text-bg-base/70 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>

                    <div className="flex flex-col gap-1">
                      <h2 className="text-lg font-semibold">{item.title}</h2>
                      <p className="text-sm leading-[1.6] text-bg-base/75 group-hover:text-white/80">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
