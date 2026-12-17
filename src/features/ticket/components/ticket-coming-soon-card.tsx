import Image from 'next/image'

import { EVENT_START, TICKET_SCHEDULE } from '../const'
import { TicketCountdown } from './ticket-countdown'

/**
 * Figma "F-04 / Ticket — Coming Soon": two-part notched ticket card with the event date
 * header, a locked coming-soon countdown, and key ticket milestones.
 */
export function TicketComingSoonCard() {
  return (
    <section aria-label="ข้อมูลบัตรเข้างาน" className="flex flex-col">
      {/* Dark upper stub with a folded top-right corner and bottom ticket notches. */}
      <div className="flex flex-col">
        <div
          aria-hidden
          className="h-6 bg-bg-base [clip-path:polygon(0_0,calc(100%-16px)_0,100%_100%,0_100%)]"
        />
        <div className="-mt-px flex items-center justify-between gap-2 overflow-hidden bg-bg-base px-3 pt-px pb-4 min-[390px]:gap-3 min-[390px]:px-4">
          <Image
            src="/images/logo.png"
            alt="Intania Music Fest"
            width={120}
            height={69}
            priority
            className="h-auto w-20 shrink-0 object-contain min-[360px]:w-24 min-[390px]:w-[120px]"
          />
          <p className="flex items-end justify-center gap-1.5 min-[390px]:gap-2">
            <span className="font-display text-[32px] leading-[1.2] font-medium tracking-[-0.02em] text-white min-[360px]:text-4xl min-[390px]:text-[48px]">
              28
            </span>
            <span className="flex flex-col items-start gap-1 font-card text-xs leading-[1.2] font-semibold whitespace-nowrap min-[360px]:text-sm min-[390px]:text-base">
              <span className="bg-white px-1.5 py-1 text-bg-base min-[390px]:px-2">
                มกราคม 2570
              </span>
              <span className="text-white">17:00-22:00 น.</span>
            </span>
          </p>
        </div>
        <div
          aria-hidden
          className="-mt-px h-[17px] bg-bg-base [clip-path:polygon(0_0,100%_0,100%_1px,calc(100%-16px)_100%,16px_100%,0_1px)]"
        />
      </div>

      {/* White lower body with matching top notches and a hard drop shadow. */}
      <div className="flex flex-col drop-shadow-[4px_4px_0_var(--color-bg-deep)]">
        <div
          aria-hidden
          className="h-4 bg-white [clip-path:polygon(16px_0,calc(100%-16px)_0,100%_100%,0_100%)]"
        />
        <div className="-mt-px flex flex-col items-center gap-6 bg-white px-4 pt-[9px] pb-4">
          <div className="flex w-full flex-col items-center gap-3">
            <div className="flex flex-col items-center gap-2">
              <div className="flex w-18 flex-col">
                <div
                  aria-hidden
                  className="h-2 bg-brand-red-ink [clip-path:polygon(0_0,calc(100%-8px)_0,100%_100%,0_100%)]"
                />
                <div className="-mt-px flex items-center justify-center bg-brand-red-ink px-4 pt-[9px] pb-4">
                  <Image src="/icons/lock.svg" alt="" width={40} height={40} />
                </div>
              </div>
              <h2 className="text-center font-display text-[28px] leading-[1.2] font-medium tracking-[0.04em] text-bg-base min-[390px]:text-[32px]">
                COMING SOON
              </h2>
            </div>

            <TicketCountdown to={EVENT_START.getTime()} />
          </div>

          <hr className="h-0.5 w-full border-0 bg-[repeating-linear-gradient(to_right,var(--color-bg-base)_0_8px,transparent_8px_16px)]" />

          <ol className="flex w-full flex-col gap-4">
            {TICKET_SCHEDULE.map((item) => (
              <li key={item.date} className="flex items-center gap-3">
                <span className="flex w-24 shrink-0 items-center justify-center bg-surface-pink p-2 font-card text-xs leading-[1.5] font-semibold whitespace-nowrap text-bg-base min-[360px]:w-26 min-[360px]:text-sm min-[390px]:w-28 min-[390px]:text-base">
                  {item.date}
                </span>
                <div className="flex min-w-0 flex-1 flex-col font-card">
                  <p className="text-sm leading-[1.2] font-medium text-bg-base min-[360px]:text-base">
                    {item.title}
                  </p>
                  <p className="text-xs leading-[1.5] font-normal text-brand-red-dark min-[360px]:text-sm">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
