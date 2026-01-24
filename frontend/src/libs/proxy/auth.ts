import { NextRequest, NextResponse } from 'next/server';
import { CookieNames, Routes } from '@/constants';
import { getCookie } from './middlewareCookies';

const authPaths = [Routes.Login.href, Routes.Register.href];

function decodeJwtPayload(token: string): { sub: string; role: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
    return payload;
  } catch {
    return null;
  }
}

export const handleAuth = async (request: NextRequest): Promise<NextResponse | null> => {
  const accessToken = getCookie({ request, name: CookieNames.ACCESS_TOKEN });
  const pathname = request.nextUrl.pathname;
  const isAuthPath = authPaths.includes(pathname);
  const isAdminPath = pathname.startsWith('/admin');

  if (!accessToken) {
    if (isAuthPath) {
      return null;
    }
    return NextResponse.redirect(new URL(Routes.Login.href, request.url));
  }

  const payload = decodeJwtPayload(accessToken);
  const role = payload?.role || 'user';
  const isAdmin = role === 'admin';

  if (isAuthPath) {
    const redirectUrl = isAdmin ? Routes.Admin.Home.href : Routes.Home.href;
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }

  if (isAdminPath && !isAdmin) {
    return NextResponse.redirect(new URL(Routes.Home.href, request.url));
  }

  if (isAdmin && pathname === '/') {
    return NextResponse.redirect(new URL(Routes.Admin.Home.href, request.url));
  }

  return null;
};
