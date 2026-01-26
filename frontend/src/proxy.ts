import { NextRequest, NextResponse } from 'next/server';
import { handleAuth } from '@/libs/proxy/auth';

export async function proxy(request: NextRequest) {
  const authResponse = await handleAuth(request);
  if (authResponse) {
    return authResponse;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api|.*\\.svg$|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.ico$).*)'],
};
