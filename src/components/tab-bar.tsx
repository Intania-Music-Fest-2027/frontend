'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { cn } from '@/utils/cn'

export type Tab = 'home' | 'rank' | 'rewards' | 'ticket' | 'contact' | 'profile' | 'login'

/**
 * What the second tab is: the group rank in the Engineering round, rewards from the Chula round
 * on, or not known yet (settings still loading), when it is a blank placeholder.
 */
export type SecondTab = 'rank' | 'rewards' | 'unknown'

/** Signed in, guest, or not known yet (loading, or /v1/me failed). */
export type TabBarSession = 'signed-in' | 'guest' | 'unknown'

type Props = {
  /** The tab of the current page, drawn in the active color. */
  active?: Tab
  /**
   * Guests get "เข้าสู่ระบบ" instead of "โปรไฟล์", and a lock on the ticket. While unknown,
   * the last tab is a blank placeholder and the lock is hidden.
   */
  session: TabBarSession
  second: SecondTab
  /** Called immediately when a tab starts client-side navigation. */
  onSelect?: (tab: Tab) => void
}

type Item = { tab: Tab; href: string; label: string; icon: React.ReactNode }

const SECOND_ITEMS: Record<Exclude<SecondTab, 'unknown'>, Item> = {
  rank: { tab: 'rank', href: '/rank', label: 'อันดับกลุ่ม', icon: <UsersIcon /> },
  rewards: { tab: 'rewards', href: '/rewards', label: 'ของรางวัล', icon: <GiftIcon /> },
}

function activeTabFor(pathname: string): Tab | undefined {
  if (pathname === '/' || pathname === '/points' || pathname.startsWith('/points/')) return 'home'
  if (pathname === '/rank' || pathname.startsWith('/rank/')) return 'rank'
  if (pathname === '/rewards' || pathname.startsWith('/rewards/')) return 'rewards'
  if (pathname === '/ticket' || pathname.startsWith('/ticket/')) return 'ticket'
  if (pathname === '/contact' || pathname.startsWith('/contact/')) return 'contact'
  if (pathname === '/profile' || pathname.startsWith('/profile/')) return 'profile'
  if (pathname === '/login' || pathname.startsWith('/login/')) return 'login'
  return undefined
}

/**
 * Bottom navigation from the Figma redesign ("Tab Bar/Guest" and "Tab Bar/Early").
 * Mounted in the shared `(tabs)` layout so it stays visible across tab switches.
 */
export function TabBar({ session, second }: { session: TabBarSession; second: SecondTab }) {
  const pathname = usePathname()
  const routeTab = activeTabFor(pathname)
  // Optimistically highlight the clicked tab until `pathname` catches up.
  const [pending, setPending] = useState<{ from: string; tab: Tab } | null>(null)
  // Drop it once the route changes. If it were kept, coming back to `from` without a tab
  // (logging out, the back button) would highlight the old tab again instead of this page's.
  if (pending && pending.from !== pathname) setPending(null)
  const active = pending && pending.from === pathname ? pending.tab : routeTab

  return (
    <TabBarView
      active={active}
      session={session}
      second={second}
      onSelect={(tab) => setPending(tab === routeTab ? null : { from: pathname, tab })}
    />
  )
}

/**
 * Stateless presentation of the bottom navigation (also safe as a Suspense fallback
 * because it does not read router hooks). Fixed to the bottom: pages leave pb-28 free.
 */
export function TabBarView({ active, session, second, onSelect }: Props) {
  const home: Item = { tab: 'home', href: '/', label: 'Home', icon: <HomeIcon /> }
  const secondItem: Item | null = second === 'unknown' ? null : SECOND_ITEMS[second]
  const last: Item | null =
    session === 'signed-in'
      ? { tab: 'profile', href: '/profile', label: 'โปรไฟล์', icon: <UserIcon /> }
      : session === 'guest'
        ? { tab: 'login', href: '/login', label: 'เข้าสู่ระบบ', icon: <LoginIcon /> }
        : null
  const right: Item[] = [{ tab: 'contact', href: '/contact', label: 'ติดตาม', icon: <BellIcon /> }]

  return (
    <nav
      aria-label="เมนูหลัก"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-bg-tabbar pb-[max(1.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="mx-auto grid h-16 max-w-[430px] grid-cols-5 px-1 min-[390px]:px-1.5">
        <TabLink item={home} active={home.tab === active} onSelect={onSelect} />
        {secondItem ? (
          <TabLink item={secondItem} active={secondItem.tab === active} onSelect={onSelect} />
        ) : (
          <div aria-hidden className="min-w-0" />
        )}

        {/* The ticket sits on a red disc that rises above the bar. */}
        <Link
          href="/ticket"
          aria-current={active === 'ticket' ? 'page' : undefined}
          onNavigate={() => onSelect?.('ticket')}
          className="-mt-[22px] flex min-w-0 flex-col items-center gap-1 text-[10px] font-semibold whitespace-nowrap text-white outline-offset-2 focus-visible:outline-2 focus-visible:outline-white min-[360px]:-mt-[27px] min-[360px]:text-[11.5px]"
        >
          <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full border-5 border-bg-tabbar bg-primary min-[360px]:size-16">
            <TicketIcon />
            {session === 'guest' && (
              <span className="absolute -right-[5px] -bottom-[5px] flex size-6 items-center justify-center rounded-full border-2 border-bg-tabbar bg-white">
                <LockIcon />
              </span>
            )}
          </span>
          บัตรเข้างาน
        </Link>

        {right.map((item) => (
          <TabLink key={item.tab} item={item} active={item.tab === active} onSelect={onSelect} />
        ))}
        {last ? (
          <TabLink item={last} active={last.tab === active} onSelect={onSelect} />
        ) : (
          <div aria-hidden className="min-w-0" />
        )}
      </div>
    </nav>
  )
}

function TabLink({
  item,
  active,
  onSelect,
}: {
  item: Item
  active: boolean
  onSelect?: (tab: Tab) => void
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      onNavigate={() => onSelect?.(item.tab)}
      className={cn(
        'flex min-w-0 flex-col items-center gap-[3px] pt-3 text-[10px] font-medium whitespace-nowrap text-text-muted outline-offset-[-2px] focus-visible:outline-2 focus-visible:outline-white min-[360px]:text-[11.5px]',
        active && 'font-bold text-brand-active',
      )}
    >
      {item.icon}
      {item.label}
    </Link>
  )
}

// Icons from the Figma file (Icon/home, Icon/users, ...), drawn in currentColor so a tab can
// change color when it is active.

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

function HomeIcon() {
  return (
    <svg aria-hidden width={24} height={24} viewBox="0 0 24 24" {...stroke}>
      <path d="M3 10.5L12 3L21 10.5V20C21 20.2652 20.8946 20.5196 20.7071 20.7071C20.5196 20.8946 20.2652 21 20 21H15V15H9V21H4C3.73478 21 3.48043 20.8946 3.29289 20.7071C3.10536 20.5196 3 20.2652 3 20V10.5Z" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg aria-hidden width={24} height={24} viewBox="0 0 24 24" {...stroke}>
      <path d="M12.5 8C12.5 9.933 10.933 11.5 9 11.5C7.067 11.5 5.5 9.933 5.5 8C5.5 6.067 7.067 4.5 9 4.5C10.933 4.5 12.5 6.067 12.5 8Z" />
      <path d="M2.5 20C2.5 18.2761 3.18482 16.6228 4.40381 15.4038C5.62279 14.1848 7.27609 13.5 9 13.5C10.7239 13.5 12.3772 14.1848 13.5962 15.4038C14.8152 16.6228 15.5 18.2761 15.5 20" />
      <path d="M16 4.5C16.9283 4.5 17.8185 4.86875 18.4749 5.52513C19.1313 6.1815 19.5 7.07174 19.5 8C19.5 8.92826 19.1313 9.8185 18.4749 10.4749C17.8185 11.1313 16.9283 11.5 16 11.5M18 14.5C19.016 15.0274 19.8748 15.8137 20.4894 16.7795C21.104 17.7453 21.4526 18.8562 21.5 20" />
    </svg>
  )
}

// Not in the Figma file yet: the designer will draw one. Until then, the gift from the Home page's
// "ของรางวัลเร็ว ๆ นี้" button (public/icons/gift.svg), drawn at 24px so its stroke matches.
function GiftIcon() {
  return (
    <svg aria-hidden width={24} height={24} viewBox="0 0 20 20" {...stroke} strokeWidth={1.66667}>
      <path d="M3.33333 6.66667H16.6667C17.1269 6.66667 17.5 7.03976 17.5 7.5V9.16667C17.5 9.6269 17.1269 10 16.6667 10H3.33333C2.8731 10 2.5 9.6269 2.5 9.16667V7.5C2.5 7.03976 2.8731 6.66667 3.33333 6.66667Z" />
      <path d="M10 6.66667V17.5M10 6.66667C10 6.66667 8.75 2.91667 6.66667 3.5C5 4 5.5 6.66667 7.5 6.66667M10 6.66667C10 6.66667 11.25 2.91667 13.3333 3.5C15 4 14.5 6.66667 12.5 6.66667M10 17.5H5C4.77899 17.5 4.56702 17.4122 4.41074 17.2559C4.25446 17.0996 4.16667 16.8877 4.16667 16.6667V10M10 17.5H15C15.221 17.5 15.433 17.4122 15.5893 17.2559C15.7455 17.0996 15.8333 16.8877 15.8333 16.6667V10" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg aria-hidden width={24} height={24} viewBox="0 0 24 24" {...stroke}>
      <path d="M6 8C6 6.4087 6.63214 4.88258 7.75736 3.75736C8.88258 2.63214 10.4087 2 12 2C13.5913 2 15.1174 2.63214 16.2426 3.75736C17.3679 4.88258 18 6.4087 18 8C18 15 21 17 21 17H3C3 17 6 15 6 8Z" />
      <path d="M10.3 21C10.4674 21.3044 10.7134 21.5583 11.0125 21.7352C11.3115 21.912 11.6526 22.0053 12 22.0053C12.3474 22.0053 12.6885 21.912 12.9875 21.7352C13.2866 21.5583 13.5326 21.3044 13.7 21" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg aria-hidden width={24} height={24} viewBox="0 0 24 24" {...stroke}>
      <path d="M16 8C16 10.2091 14.2091 12 12 12C9.79086 12 8 10.2091 8 8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8Z" />
      <path d="M4 21C4 18.8783 4.84285 16.8434 6.34315 15.3431C7.84344 13.8429 9.87827 13 12 13C14.1217 13 16.1566 13.8429 17.6569 15.3431C19.1571 16.8434 20 18.8783 20 21" />
    </svg>
  )
}

function LoginIcon() {
  return (
    <svg aria-hidden width={24} height={24} viewBox="0 0 24 24" {...stroke}>
      <path d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15" />
      <path d="M10 7L15 12L10 17M15 12H3" />
    </svg>
  )
}

function TicketIcon() {
  return (
    <svg aria-hidden width={28} height={28} viewBox="0 0 28 28" {...stroke} strokeWidth={2.33333}>
      <path d="M3.5 7H24.5V11.6667C23.8812 11.6667 23.2877 11.9125 22.8501 12.3501C22.4125 12.7877 22.1667 13.3812 22.1667 14C22.1667 14.6188 22.4125 15.2123 22.8501 15.6499C23.2877 16.0875 23.8812 16.3333 24.5 16.3333V21H3.5V16.3333C4.11884 16.3333 4.71233 16.0875 5.14992 15.6499C5.5875 15.2123 5.83333 14.6188 5.83333 14C5.83333 13.3812 5.5875 12.7877 5.14992 12.3501C4.71233 11.9125 4.11884 11.6667 3.5 11.6667V7Z" />
      <path d="M17.5 7V9.33333M17.5 12.8333V15.1667M17.5 18.6667V21" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg
      aria-hidden
      width={12}
      height={12}
      viewBox="0 0 12 12"
      {...stroke}
      strokeWidth={1}
      className="text-brand-red-dark"
    >
      <path d="M3.5 5.5H8.5C9.05228 5.5 9.5 5.94772 9.5 6.5V9.5C9.5 10.0523 9.05228 10.5 8.5 10.5H3.5C2.94772 10.5 2.5 10.0523 2.5 9.5V6.5C2.5 5.94772 2.94772 5.5 3.5 5.5Z" />
      <path d="M4 5.5V4C4 3.46957 4.21071 2.96086 4.58579 2.58579C4.96086 2.21071 5.46957 2 6 2C6.53043 2 7.03914 2.21071 7.41421 2.58579C7.78929 2.96086 8 3.46957 8 4V5.5" />
    </svg>
  )
}
