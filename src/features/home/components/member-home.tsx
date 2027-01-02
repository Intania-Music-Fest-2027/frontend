import Image from 'next/image'
import Link from 'next/link'

import { VinylRecord } from '@/components/vinyl-record'
import type { Profile } from '@/types/auth'

import { FriendCodeEntry } from './friend-code-entry'
import { InviteCode } from './invite-code'
import { InvitedCount, PointsCard } from './my-points'

/** Figma "F-01 / Home — Eng": the member's points and invite code. */
export function MemberHome({ user }: { user: Profile }) {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-page-inner">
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
              <span className="shrink-0 bg-bg-base px-2 py-1">สวัสดี</span>
              {/* wrap-anywhere: a long name with no spaces wraps instead of running off the page. */}
              <span className="min-w-0 text-xl wrap-anywhere">
                {user.nickname || user.firstName}
              </span>
            </h1>

            <PointsCard engGroup={user.engGroup} />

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
              <InvitedCount />
            </div>
            <div className="flex flex-col gap-4">
              <InviteCode code={user.inviteCode} />
              <FriendCodeEntry />
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
