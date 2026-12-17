'use client'

import { Shield } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import { FoldedButton } from '@/components/folded-button'
import type { Profile } from '@/types/auth'

import { EditProfileSheet } from './edit-profile-sheet'
import { LogoutSheet } from './logout-sheet'
import { ProfileCard } from './profile-card'

type Props = {
  /** The signed-in profile from the session; it updates when the profile is edited. */
  profile: Profile
}

/** Interactive profile view owning the edit and logout sheets. */
export function ProfileView({ profile }: Props) {
  const [editOpen, setEditOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)

  return (
    <div className="flex flex-col gap-10 px-5 pt-8">
      <ProfileCard profile={profile} onEdit={() => setEditOpen(true)} />

      <div className="flex flex-col gap-4">
        {profile.role === 'admin' && (
          <FoldedButton href="/admin">
            <Shield className="relative size-6 shrink-0" aria-hidden="true" />
            <span className="relative">แอดมินพอร์ทัล</span>
          </FoldedButton>
        )}

        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          className="flex h-13 w-full cursor-pointer items-center justify-center gap-4 border-4 border-white px-4 py-2 font-card text-lg leading-[1.2] font-semibold whitespace-nowrap text-white shadow-[4px_4px_0_white] outline-offset-4 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-white active:opacity-90"
        >
          <Image src="/icons/logout.svg" alt="" width={24} height={24} className="shrink-0" />
          ออกจากระบบ
        </button>
      </div>

      <EditProfileSheet profile={profile} open={editOpen} onOpenChange={setEditOpen} />
      <LogoutSheet profile={profile} open={logoutOpen} onOpenChange={setLogoutOpen} />
    </div>
  )
}
