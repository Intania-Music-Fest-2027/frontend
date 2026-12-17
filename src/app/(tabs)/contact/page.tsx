import type { Metadata } from 'next'

import { PageHeader } from '@/components/page-header'
import { VinylRecord } from '@/components/vinyl-record'
import { INSTAGRAM, TIKTOK } from '@/features/contact/channels'
import { ChannelSection } from '@/features/contact/components/channel-section'
import { SocialCard } from '@/features/contact/components/social-card'

export const metadata: Metadata = {
  title: 'ติดต่อ & ติดตาม | Intania Music Fest 2027',
}

/** Figma "F-05 / Contact": the festival's social accounts. */
export default function ContactPage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-page-inner">
      {/* Peeks 160px above the bottom of the screen, behind the tab bar, as in Figma. */}
      <VinylRecord className="absolute -bottom-[228px] left-1/2 h-[388px] w-[390px] -translate-x-1/2" />

      <div className="relative mx-auto w-full max-w-[430px] pt-14 pb-28">
        <PageHeader title="ติดต่อ & ติดตาม" tag="CONTACT" />
        <div className="flex flex-col gap-6 px-5 pt-8">
          <ChannelSection title="ช่องทางหลัก" tone="light">
            <SocialCard channel={INSTAGRAM} tone="light" />
          </ChannelSection>
          <ChannelSection title="ช่องทางอื่น ๆ" tone="dark">
            <SocialCard channel={TIKTOK} tone="dark" />
          </ChannelSection>
        </div>
      </div>
    </main>
  )
}
