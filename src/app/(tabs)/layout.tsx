import { SessionTabBar } from '@/components/session-tab-bar'

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SessionTabBar />
    </>
  )
}
