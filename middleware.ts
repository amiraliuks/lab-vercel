import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const LAB_VERSION = 'v2-instrumented-2026-05-16'

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname
  const ts = Date.now().toString()

  if (pathname === '/dashboard') {
    const res = NextResponse.redirect(new URL('/login?reason=A_exact', req.url))
    res.headers.set('X-Middleware-Ran', 'true')
    res.headers.set('X-Middleware-Saw-Path', pathname)
    res.headers.set('X-Middleware-Saw-Url', req.url)
    res.headers.set('X-Middleware-Action', 'blocked')
    res.headers.set('X-Middleware-Lab-Version', LAB_VERSION)
    res.headers.set('X-Middleware-Timestamp', ts)
    return res
  }

  const res = NextResponse.next()
  res.headers.set('X-Middleware-Ran', 'true')
  res.headers.set('X-Middleware-Saw-Path', pathname)
  res.headers.set('X-Middleware-Saw-Url', req.url)
  res.headers.set('X-Middleware-Action', 'passed-through')
  res.headers.set('X-Middleware-Lab-Version', LAB_VERSION)
  res.headers.set('X-Middleware-Timestamp', ts)
  return res
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
