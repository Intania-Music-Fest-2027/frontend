import type { Metadata } from 'next'
import Image from 'next/image'

import { PageHeader } from '@/components/page-header'
import { VinylRecord } from '@/components/vinyl-record'
import { SessionProfile } from '@/features/profile/components/session-profile'

export const metadata: Metadata = {
  title: 'Profile',
}

/**
 * Figma "F-06 / Profile": signed-in user's details with edit and logout bottom sheets.
 */
export default function ProfilePage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-primary">
      <Image
        src="/images/profile-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover"
      />
      {/* Peeks 144px above the bottom of the screen, behind the tab bar and clear of the buttons. */}
      <VinylRecord className="absolute -bottom-[244px] left-1/2 h-[388px] w-[390px] -translate-x-1/2" />

      <div className="relative mx-auto w-full max-w-[430px] pt-14 pb-44">
        <PageHeader title="โปรไฟล์" tag="PROFILE" />
        <SessionProfile />
      </div>
    </main>
  )
}
