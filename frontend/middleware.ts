import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

// Cookie-based check for Edge middleware (no DB calls). Pages must validate session for security.
export async function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  // Define protected routes
  const protectedPaths = ['/dashboard'];
  const isProtectedRoute = protectedPaths.some(path =>
    request.nextUrl.pathname.startsWith(path)
  );

  // If accessing a protected route without session cookie, redirect to login
  if (isProtectedRoute && !sessionCookie) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user has session cookie and tries to access auth pages, redirect to dashboard
  if (sessionCookie && (
    request.nextUrl.pathname.startsWith('/login') ||
    request.nextUrl.pathname.startsWith('/signup')
  )) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// Apply middleware to specific paths
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};