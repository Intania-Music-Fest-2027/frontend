import Image from 'next/image'
import Link from 'next/link'

import { FoldedCard } from '@/components/folded-card'
import { VinylRecord } from '@/components/vinyl-record'
import type { Profile } from '@/types/auth'

import type { PointSummary } from '../types'
import { InviteCode } from './invite-code'

type Props = {
  user: Profile
  /** null until the backend has an API for the user's points; the numbers then show "–". */
  points: PointSummary | null
}

/** Figma "F-01 / Home — Eng": the member's points and invite code. */
export function MemberHome({ user, points }: Props) {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-primary">
      <div className="relative mx-auto flex w-full max-w-[430px] flex-col items-center gap-6 pt-20 pb-28">
        <VinylRecord className="absolute top-[-288px] left-1/2 h-[388px] w-[390px] -translate-x-1/2" />

        <header className="relative flex w-full items-center justify-between border-b-2 border-bg-base px-5 py-2">
          <Image
            src="/images/logo.png"
            alt="Intania Music Fest"
            width={96}
            height={55}
            priority
            className="h-[55px] w-24 object-contain"
          />
          <p className="flex items-end gap-2 text-white">
            <span className="font-display text-[56px] leading-[1.2] font-medium tracking-[-0.02em] text-shadow-[4px_4px_0_var(--color-bg-deep)]">
              28
            </span>
            <span className="flex flex-col items-start gap-1 font-card text-lg leading-[1.2] font-semibold">
              <span className="bg-bg-base px-2 py-1">มกราคม 2570</span>
              <span>17:00-22:00 น.</span>
            </span>
          </p>
        </header>

        <div className="flex w-full max-w-[390px] flex-col gap-8 px-5">
          <div className="flex flex-col gap-6">
            <h1 className="flex items-center gap-2 font-card leading-[1.2] font-semibold text-white">
              <span className="bg-bg-base px-2 py-1">สวัสดี</span>
              <span className="text-xl">{user.nickname || user.firstName}</span>
            </h1>

            <FoldedCard
              className="drop-shadow-[4px_4px_0_var(--color-brand-red-dark)]"
              bodyClassName="gap-6 p-0"
            >
              <div className="flex items-center justify-between px-4 font-display text-sm leading-[1.2]">
                <h2 className="font-medium tracking-[0.24em] text-bg-base">MY POINT</h2>
                {user.engGroup && (
                  <p className="bg-bg-base px-2 py-1 font-bold text-white">GROUP {user.engGroup}</p>
                )}
              </div>
              {/* Figma trims these numbers to their cap height (0.7em in Space Grotesk). */}
              <p className="flex items-end justify-center gap-2 font-display">
                <span className="text-[104px] leading-[0.7] font-bold tracking-[-0.02em] text-bg-base">
                  {points ? points.total : <span className="text-bg-base/20">–</span>}
                </span>
                <span className="text-2xl leading-[0.7] font-medium text-brand-red-ink">PT</span>
              </p>
              <dl className="grid h-16 grid-cols-3 bg-bg-base">
                <PointSource label="ชวนเพื่อน" value={points?.invite} />
                <PointSource label="กิจกรรม" value={points?.activity} />
                <PointSource label="โค้ดเพื่อน" value={points?.code} />
              </dl>
            </FoldedCard>

            <div className="flex gap-2 font-card leading-[1.2] font-medium whitespace-nowrap">
              <p className="flex h-11 flex-1 items-center justify-center gap-2 border-2 border-dashed border-text-secondary p-2 text-text-secondary">
                <Image src="/icons/gift.svg" alt="" width={20} height={20} />
                ของรางวัลเร็ว ๆ นี้
              </p>
              <Link
                href="/points"
                className="flex h-11 flex-1 items-center justify-center gap-2 bg-white p-2 text-bg-base drop-shadow-[4px_4px_0_var(--color-bg-deep)]"
              >
                <Image src="/icons/clock.svg" alt="" width={20} height={20} />
                ประวัติ Point
              </Link>
            </div>
          </div>

          <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-1 font-card text-white">
              <h2 className="text-xl leading-[1.2] font-semibold">ชวนเพื่อน รับ Point</h2>
              <p className="text-sm leading-[1.6] font-medium">
                ชวนแล้ว {points?.invitedCount ?? '–'} คน
              </p>
            </div>
            <InviteCode code={user.inviteCode} />
          </section>
        </div>
      </div>
    </main>
  )
}

function PointSource({ label, value }: { label: string; value: number | undefined }) {
  return (
    <div className="flex flex-col-reverse items-center justify-center">
      <dt className="font-card text-xs leading-[1.6] font-medium text-text-secondary">{label}</dt>
      <dd className="font-display text-2xl leading-normal font-bold text-white">
        {value === undefined ? '–' : `+${value}`}
      </dd>
    </div>
  )
}
