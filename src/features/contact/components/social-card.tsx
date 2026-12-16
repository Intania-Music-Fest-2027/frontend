import Image from 'next/image'

import { cn } from '@/utils/cn'

import type { SocialChannel } from '../channels'
import { CopyHandleButton } from './copy-handle-button'

type Props = {
  channel: SocialChannel
  /** light: the main channel (white card). dark: other channels. */
  tone: 'light' | 'dark'
}

/** Figma "Social Card": a social account with a copy button and a link to follow it. */
export function SocialCard({ channel, tone }: Props) {
  const light = tone === 'light'

  return (
    <article
      className={cn(
        'flex flex-col',
        light
          ? 'drop-shadow-[4px_4px_0_var(--color-bg-deep)]'
          : 'drop-shadow-[4px_4px_0_var(--color-brand-red-dark)]',
      )}
    >
      {/* Top strip with the folded corner, 24px tall on this page. The body overlaps it by 1px so no seam shows. */}
      <div
        aria-hidden
        className={cn(
          'h-6 [clip-path:polygon(0_0,calc(100%-16px)_0,100%_100%,0_100%)]',
          light ? 'bg-white' : 'bg-bg-base',
        )}
      />
      <div
        className={cn(
          '-mt-px flex flex-col gap-6 px-4 pt-px pb-6',
          light ? 'bg-white' : 'bg-bg-base',
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <Image src={channel.icon} alt="" width={60} height={60} className="shrink-0" />
            <div className="flex min-w-0 flex-col gap-1 font-display leading-[1.2]">
              <h3
                className={cn(
                  'text-2xl leading-[1.2] font-bold',
                  light ? 'text-bg-base' : 'text-white',
                )}
              >
                {channel.name}
              </h3>
              <p
                className={cn(
                  'truncate text-base leading-[1.2] font-medium min-[390px]:text-lg',
                  light ? 'text-brand-red-ink' : 'text-text-secondary',
                )}
              >
                {channel.handle}
              </p>
            </div>
          </div>
          <CopyHandleButton handle={channel.handle} platform={channel.name} />
        </div>

        <a
          href={channel.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex h-11 items-center justify-center gap-2 p-2 font-card leading-[1.2] font-medium outline-offset-4 focus-visible:outline-2',
            light
              ? 'bg-primary text-white shadow-[4px_4px_0_white] focus-visible:outline-bg-base'
              : 'bg-white text-bg-base shadow-[4px_4px_0_var(--color-bg-deep)] focus-visible:outline-white',
          )}
        >
          ติดตามบน {channel.name}
          <Image
            src={light ? '/icons/chevron-right-white.svg' : '/icons/chevron-right.svg'}
            alt=""
            width={20}
            height={20}
          />
          <span className="sr-only">(เปิดในแท็บใหม่)</span>
        </a>
      </div>
    </article>
  )
}
