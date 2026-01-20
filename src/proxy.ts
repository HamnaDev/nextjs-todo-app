import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Define public paths
    const isPublicPath = path === '/login' || path === '/signup';

    const token = request.cookies.get('accessToken')?.value || '';

    if (isPublicPath && token) {
        // If user is already logged in, redirect to home
        return NextResponse.redirect(new URL('/', request.url));
    }

    if (!isPublicPath && !token) {
        // If trying to access protected route without token, redirect to login
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

// Matching Paths
export const config = {
    matcher: [
        '/',
        '/login',
        '/signup',
        // Add other protected routes here if any
    ],
};
