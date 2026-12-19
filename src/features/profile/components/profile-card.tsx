import Image from 'next/image'

import type { Profile } from '@/types/auth'
import { formatPhone } from '@/utils/phone'

import { formatAcademicInfo, genderLabel, getAvatarInitial, userTypeLabel } from '../utils'

type Props = {
  profile: Profile
  onEdit: () => void
}

/** Figma "Profile Card": chamfered white profile summary with the dark edit action bar below it. */
export function ProfileCard({ profile, onEdit }: Props) {
  return (
    <section aria-label="ข้อมูลส่วนตัว" className="flex flex-col">
      <div className="flex flex-col">
        <div
          aria-hidden
          className="h-6 bg-white [clip-path:polygon(0_0,calc(100%-16px)_0,100%_100%,0_100%)]"
        />
        <div className="-mt-px flex flex-col gap-[14px] bg-white px-4 pt-px pb-4">
          <div className="flex items-center gap-4">
            {/* Folded red initial avatar (72x72 with 8px top-right corner cut). */}
            <div className="flex w-18 shrink-0 flex-col">
              <div
                aria-hidden
                className="h-2 bg-brand-red-ink [clip-path:polygon(0_0,calc(100%-8px)_0,100%_100%,0_100%)]"
              />
              <div className="-mt-px flex items-center justify-center bg-brand-red-ink px-4 pt-[9px] pb-4">
                <span className="flex size-10 items-center justify-center font-card text-[40px] leading-[1.2] font-semibold text-white">
                  {getAvatarInitial(profile.firstName)}
                </span>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
              {profile.engGroup && (
                <p className="bg-bg-base px-2 py-1 font-display text-sm leading-[1.2] font-bold text-white">
                  GROUP {profile.engGroup}
                </p>
              )}
              <div className="flex w-full flex-col">
                <h2 className="flex flex-wrap gap-x-2 font-card text-xl leading-[1.2] font-medium wrap-anywhere text-bg-base">
                  <span>{profile.firstName}</span>
                  <span>{profile.lastName}</span>
                </h2>
                <p className="font-card text-base leading-[1.5] font-normal text-brand-red-dark">
                  {formatAcademicInfo(profile)}
                </p>
              </div>
            </div>
          </div>

          <hr className="h-0.5 w-full border-0 bg-[repeating-linear-gradient(to_right,var(--color-bg-base)_0_8px,transparent_8px_16px)]" />

          <dl className="grid grid-cols-2 gap-x-6 gap-y-2 min-[390px]:gap-x-8">
            {profile.studentId ? (
              <DetailItem label="รหัสนิสิต" value={profile.studentId} latin />
            ) : (
              <DetailItem label="สถานะ" value={userTypeLabel(profile)} />
            )}
            <DetailItem label="ชื่อเล่น" value={profile.nickname || '-'} />
            <DetailItem label="เบอร์โทรศัพท์" value={formatPhone(profile.phone)} latin />
            <DetailItem label="เพศ" value={genderLabel(profile.gender)} />
            <DetailItem
              label="อีเมล"
              value={profile.email}
              latin
              className="col-span-2"
              valueClassName="break-all"
            />
          </dl>
        </div>
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="flex w-full cursor-pointer items-center gap-4 bg-bg-base px-6 py-4 text-left outline-offset-2 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-white active:opacity-90"
      >
        <Image src="/icons/edit.svg" alt="" width={24} height={24} className="shrink-0" />
        <span className="flex min-w-0 flex-1 flex-col font-card">
          <span className="text-base leading-[1.2] font-medium text-white">แก้ไขข้อมูลส่วนตัว</span>
          <span className="text-sm leading-[1.5] font-normal text-text-secondary">
            ชื่อจริง · นามสกุล · ชื่อเล่น · เบอร์โทร · เพศ
          </span>
        </span>
      </button>
    </section>
  )
}

function DetailItem({
  label,
  value,
  latin = false,
  className,
  valueClassName,
}: {
  label: string
  value: string
  latin?: boolean
  className?: string
  valueClassName?: string
}) {
  return (
    <div className={`min-w-0 ${className ?? ''}`}>
      <dt className="font-card text-sm leading-[1.2] font-normal text-brand-red-dark">{label}</dt>
      <dd
        className={`${latin ? 'font-display' : 'font-card'} text-base leading-[1.6] font-medium wrap-anywhere text-bg-base ${valueClassName ?? ''}`}
      >
        {value}
      </dd>
    </div>
  )
}
