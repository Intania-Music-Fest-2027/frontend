import { GuestHome } from '@/features/home/components/guest-home'
import { MemberHome } from '@/features/home/components/member-home'
import { getSignedInUser } from '@/lib/signed-in-user'

// Figma "F-01 / Home": the guest poster, or the member's points once signed in.
// Wrapped in Suspense by loading.tsx (Cache Components) because it reads the session cookie.
export default async function HomePage() {
  const user = await getSignedInUser()

  // TODO: pass the user's points once the backend has an API for them.
  return user ? <MemberHome user={user} points={null} /> : <GuestHome />
}
