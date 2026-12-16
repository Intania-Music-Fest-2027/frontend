import { NextResponse, type NextRequest } from 'next/server'

import {
  INVITE_REF_COOKIE,
  INVITE_REF_MAX_AGE,
  normalizeInviteCode,
} from '@/features/auth/invite-ref'

// Landing URL of invite links: /web/register?ref=CODE (the path the backend puts in invite links).
// Saves the code for /register, then sends the invitee to sign in.
export function GET(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/login', request.url))

  const code = normalizeInviteCode(request.nextUrl.searchParams.get('ref'))
  if (code) {
    response.cookies.set(INVITE_REF_COOKIE, code, {
      path: '/',
      maxAge: INVITE_REF_MAX_AGE,
      sameSite: 'lax',
    })
  }

  return response
}
