'use client'

import { useSyncExternalStore } from 'react'

type Props = {
  /** When the countdown reaches zero, in milliseconds since the epoch. */
  to: number
}

// A clock in whole seconds that ticks every second. The server has no clock to show, so the
// numbers render as "--" until the page runs in the browser.
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000)
  return () => clearInterval(id)
}
const nowInSeconds = () => Math.floor(Date.now() / 1000)
const noClockOnServer = () => null

const UNITS = ['วัน', 'ชั่วโมง', 'นาที', 'วินาที'] as const

/** Four-tile countdown until the event, as in Figma "F-04 / Ticket — Coming Soon". */
export function TicketCountdown({ to }: Props) {
  const now = useSyncExternalStore(subscribe, nowInSeconds, noClockOnServer)
  const values = now === null ? null : split(Math.max(0, Math.floor(to / 1000) - now))
  const shown = values?.map((n, i) => (i === 0 ? String(n) : String(n).padStart(2, '0')))

  return (
    <div className="w-full">
      <p className="sr-only">
        {values ? `เหลืออีก ${values[0]} วัน ${values[1]} ชั่วโมง ${values[2]} นาที` : 'นับถอยหลังสู่วันงาน'}
      </p>
      <div aria-hidden className="grid w-full grid-cols-4 gap-2 text-center">
        {UNITS.map((unit, i) => (
          <div
            key={unit}
            className="flex flex-col items-center bg-bg-base px-1 py-2 min-[390px]:px-2"
          >
            <span className="font-display text-2xl leading-[1.2] font-bold tracking-[-0.01em] text-white tabular-nums min-[390px]:text-[32px]">
              {shown?.[i] ?? '--'}
            </span>
            <span className="font-card text-xs leading-[1.5] font-normal whitespace-nowrap text-text-secondary min-[390px]:text-sm">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function split(seconds: number): [number, number, number, number] {
  return [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ]
}
