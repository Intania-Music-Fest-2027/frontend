import { unstable_rethrow } from 'next/navigation'

import { getUserFromCookie } from './auth'

/**
 * The signed-in user for pages that also work for guests: null when signed out, and also when
 * the backend is down, so the page still renders. Call it inside <Suspense> (it reads cookies).
 */
export async function getSignedInUser() {
  try {
    return await getUserFromCookie()
  } catch (error) {
    unstable_rethrow(error) // let Next.js handle its own signals (e.g. from cookies() while prerendering)
    console.error('could not load the signed-in user', error)
    return null
  }
}
