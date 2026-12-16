import type { Metadata } from 'next'
import Image from 'next/image'
import { redirect } from 'next/navigation'

import { PageHeader } from '@/components/page-header'
import { VinylRecord } from '@/components/vinyl-record'
import { ProfileView } from '@/features/profile/components/profile-view'
import { getSignedInUser } from '@/lib/signed-in-user'

export const metadata: Metadata = {
  title: 'โปรไฟล์ | Intania Music Fest 2027',
}

/**
 * Figma "F-06 / Profile": signed-in user's details with edit and logout bottom sheets.
 * Wrapped in Suspense by loading.tsx (Cache Components) because it reads the session cookie.
 */
export default async function ProfilePage() {
  const user = await getSignedInUser()

  if (!user) {
    redirect('/login')
  }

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
      {/* Peeks 160px above the bottom of the screen, behind the tab bar, as in Figma. */}
      <VinylRecord className="absolute -bottom-[228px] left-1/2 h-[388px] w-[390px] -translate-x-1/2" />

      <div className="relative mx-auto w-full max-w-[430px] pt-14 pb-28">
        <PageHeader title="โปรไฟล์" tag="PROFILE" />
        <ProfileView initialProfile={user} />
      </div>
    </main>
  )
}
