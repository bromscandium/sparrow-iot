import { NextRequest, NextResponse } from 'next/server';
import { CookieNames, Routes } from '@/constants';
import { getCookie } from './middlewareCookies';

const authPaths = [Routes.Login.href, Routes.Register.href];

export const handleAuth = async (request: NextRequest): Promise<NextResponse | null> => {
  const accessToken = getCookie({ request, name: CookieNames.ACCESS_TOKEN });
  const isAuthPath = authPaths.includes(request.nextUrl.pathname);

  if (accessToken && isAuthPath) {
    return NextResponse.redirect(new URL(Routes.Home.href, request.url));
  }

  if (!accessToken && !isAuthPath) {
    return NextResponse.redirect(new URL(Routes.Login.href, request.url));
  }

  return null;
};
