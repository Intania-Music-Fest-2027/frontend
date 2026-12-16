import type { Metadata } from 'next'

import { PageHeader } from '@/components/page-header'
import { TicketComingSoonCard } from '@/features/ticket/components/ticket-coming-soon-card'

export const metadata: Metadata = {
  title: 'บัตรเข้างาน | Intania Music Fest 2027',
}

/** Figma "F-04 / Ticket — Coming Soon": countdown and schedule before tickets open. */
export default function TicketPage() {
  return (
    <main className="flex flex-1 flex-col bg-primary">
      <div className="mx-auto w-full max-w-[430px] pt-14 pb-28">
        <PageHeader title="บัตรเข้างาน" tag="MY TICKET" />
        <div className="px-5 pt-8">
          <TicketComingSoonCard />
        </div>
      </div>
    </main>
  )
}
