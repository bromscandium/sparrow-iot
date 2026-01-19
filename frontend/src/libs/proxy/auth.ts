import { NextRequest, NextResponse } from 'next/server';
import { CookieNames, Routes } from '@/constants';
import { getCookie } from './middlewareCookies';

const authPaths = [Routes.Login.href, Routes.Register.href];

export const handleAuth = async (request: NextRequest): Promise<NextResponse | null> => {
  const accessToken = getCookie({ request, name: CookieNames.ACCESS_TOKEN });
  const refreshToken = getCookie({ request, name: CookieNames.REFRESH_TOKEN });
  const currentPath = request.nextUrl.pathname;

  if (authPaths.includes(currentPath) && accessToken && refreshToken) {
    return NextResponse.redirect(new URL(Routes.Devices.href, request.url));
  }

  if (!authPaths.includes(currentPath) && !accessToken && !refreshToken) {
    return NextResponse.redirect(new URL(Routes.Login.href, request.url));
  }

  return null;
};
