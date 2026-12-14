'use client'

import { Fragment, useSyncExternalStore } from 'react'

import { cn } from '@/utils/cn'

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

/** Days, hours, minutes and seconds left until the event, as in the Figma guest home. */
export function Countdown({ to }: Props) {
  const now = useSyncExternalStore(subscribe, nowInSeconds, noClockOnServer)
  const values = now === null ? null : split(Math.max(0, Math.floor(to / 1000) - now))
  const shown = values?.map((n, i) => (i === 0 ? String(n) : String(n).padStart(2, '0')))

  return (
    <div className="flex w-full max-w-[350px] flex-col">
      <p className="sr-only">
        {values ? `เหลืออีก ${values[0]} วัน ${values[1]} ชั่วโมง ${values[2]} นาที` : 'นับถอยหลังสู่วันงาน'}
      </p>
      <div aria-hidden className="-mb-4 flex items-center gap-2">
        {UNITS.map((unit, i) => (
          <Fragment key={unit}>
            {i > 0 && <span className={cn(numberClass, 'text-primary')}>:</span>}
            <span className="flex flex-1 justify-center pt-2.5 pb-2">
              <span className={cn(numberClass, 'text-white tabular-nums')}>
                {shown?.[i] ?? '--'}
              </span>
            </span>
          </Fragment>
        ))}
      </div>
      <div aria-hidden className="flex gap-2">
        {UNITS.map((unit) => (
          <span
            key={unit}
            className="flex-1 pt-2.5 pb-2 text-center font-card text-xs leading-normal text-text-secondary"
          >
            {unit}
          </span>
        ))}
      </div>
    </div>
  )
}

const numberClass = 'font-card text-4xl leading-[1.2] font-semibold tracking-[0.02em]'

function split(seconds: number): [number, number, number, number] {
  return [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    seconds % 60,
  ]
}
