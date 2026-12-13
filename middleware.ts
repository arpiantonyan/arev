import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', request.nextUrl.pathname)
  const response = NextResponse.next({
    request: { headers: requestHeaders },
  })

  if (process.env.SITE_INDEXING === 'block') {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  if (request.nextUrl.pathname.includes('/experiences')) {
    response.headers.set('X-Robots-Tag', 'noindex')
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/|icon.svg).*)'],
}
