import Image from 'next/image'

import { FoldedButton } from '@/components/folded-button'
import { VinylRecord } from '@/components/vinyl-record'

import { EVENT_START, GOOGLE_CALENDAR_URL, ICS_FILE_PATH } from '../const'
import { Countdown } from './countdown'

/** Figma "F-01 / Home — Guest": the event poster, a sign-in button and a countdown. */
export function GuestHome() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-[linear-gradient(to_bottom,var(--color-brand-red-dark),var(--color-primary))]">
      {/* Stage lights: a brighter red glow at the top. */}
      <div className="absolute inset-x-0 top-0 h-[230px] bg-[linear-gradient(to_bottom,#d0403ef2,#a8191f99_45%,#2a050800)]" />

      <div className="relative mx-auto flex w-full max-w-[430px] flex-1 flex-col items-center gap-3 pt-16">
        <VinylRecord className="absolute top-[-192px] left-1/2 h-[388px] w-[390px] -translate-x-1/2" />

        <Image
          src="/images/logo.png"
          alt="Intania Music Fest"
          width={280}
          height={160}
          priority
          className="relative h-[160px] w-[280px] object-contain"
        />

        <div className="relative flex w-full flex-col items-center gap-4">
          <div className="flex w-full flex-col items-center gap-2">
            {/* Dark banner with a cut end, flush with the left edge. */}
            <div className="flex w-full">
              <div className="flex min-h-18 w-[328px] max-w-[calc(100%-40px)] flex-col justify-center bg-bg-base py-2 pl-5 font-card leading-[1.6]">
                <h1 className="text-lg font-semibold text-white">กลับมาอีกครั้ง เทศกาลดนตรีสุดยิ่งใหญ่</h1>
                <p className="text-sm font-medium text-text-secondary">
                  ที่ชาวอินทาเนีย และเพื่อนจุฬาฯ ห้ามพลาด !
                </p>
              </div>
              <div className="w-10 shrink-0 bg-bg-base [clip-path:polygon(0_0,100%_0,0_100%)]" />
            </div>

            <div className="flex w-full max-w-[350px] flex-col items-center px-5">
              <p className="flex items-center justify-center gap-2 text-white">
                <span className="font-display text-[64px] leading-[1.2] font-medium tracking-[-0.02em] text-shadow-[4px_4px_0_var(--color-bg-deep)]">
                  28
                </span>
                <span className="bg-bg-base p-2 font-card text-[32px] leading-[1.2] font-semibold tracking-[-0.02em]">
                  มกราคม
                </span>
                <span className="bg-white p-2 font-display text-[32px] leading-[1.2] font-bold tracking-[-0.02em] text-bg-base">
                  2570
                </span>
              </p>
              <div className="flex w-[251px] flex-col gap-1 text-center font-card font-medium text-white">
                <p className="text-2xl leading-[1.2]">17:00 - 22:00 น.</p>
                <p className="text-sm leading-[1.6]">
                  ณ ลานอินทาเนีย คณะวิศวกรรมศาสตร์
                  <br />
                  จุฬาลงกรณ์มหาวิทยาลัย
                </p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-[390px] px-5">
            <FoldedButton href="/login">
              <Image src="/icons/login.svg" alt="" width={24} height={24} className="relative" />
              <span className="relative">ลงทะเบียน / เข้าสู่ระบบ</span>
            </FoldedButton>
          </div>
        </div>

        {/* Dark lower part with a slanted top edge; it fills the rest of the screen. */}
        <div className="relative flex w-full flex-1 flex-col">
          <div className="h-7 w-full bg-bg-base [clip-path:polygon(0_100%,100%_0,100%_100%)]" />
          <div className="-mt-px flex flex-1 flex-col items-center gap-2 bg-bg-base p-1 pb-28">
            <Countdown to={EVENT_START.getTime()} />
            <div className="grid w-full max-w-[380px] grid-cols-2 gap-3 px-5 min-[390px]:gap-4">
              <CalendarLink href={GOOGLE_CALENDAR_URL} icon="/images/google-calendar.svg">
                Google Calendar
              </CalendarLink>
              <CalendarLink href={ICS_FILE_PATH} icon="/images/apple-logo.svg">
                Apple Calendar
              </CalendarLink>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function CalendarLink({
  href,
  icon,
  children,
}: {
  href: string
  icon: string
  children: React.ReactNode
}) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="flex h-11 items-center justify-center gap-2 border-4 border-white px-1 py-2 font-card text-sm leading-[1.2] font-medium whitespace-nowrap text-white shadow-[4px_4px_0_white] min-[390px]:px-2 min-[390px]:text-base"
    >
      <Image src={icon} alt="" width={20} height={20} className="size-5 shrink-0 object-contain" />
      {children}
    </a>
  )
}
