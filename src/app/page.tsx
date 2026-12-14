import { unstable_rethrow } from 'next/navigation'
import { Suspense } from 'react'

import { TabBar } from '@/components/tab-bar'
import { GuestHome } from '@/features/home/components/guest-home'
import { MemberHome } from '@/features/home/components/member-home'
import { getUserFromCookie } from '@/lib/auth'

// Figma "F-01 / Home": the guest poster, or the member's points once signed in.
export default function HomePage() {
  return (
    <Suspense fallback={<main className="flex-1 bg-primary" />}>
      <Home />
    </Suspense>
  )
}

// Reads the session cookie, so it renders inside <Suspense> (Cache Components).
async function Home() {
  const user = await getSignedInUser()

  return (
    <>
      {/* TODO: pass the user's points once the backend has an API for them. */}
      {user ? <MemberHome user={user} points={null} /> : <GuestHome />}
      <TabBar active="home" signedIn={user !== null} />
    </>
  )
}

// The home page still works when the backend is down: it shows the guest poster.
async function getSignedInUser() {
  try {
    return await getUserFromCookie()
  } catch (error) {
    unstable_rethrow(error) // let Next.js handle its own signals (e.g. from cookies() while prerendering)
    console.error('home: could not load the signed-in user', error)
    return null
  }
}
