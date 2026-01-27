'use server';

import { cookies } from 'next/headers';

export interface SetCookieParams {
  name: string;
  value: string;
  maxAge: number;
}

export interface GetCookieParams {
  name: string;
}

export async function setCookie({ name, value, maxAge }: SetCookieParams) {
  const cookieStore = await cookies();
  // ACCESS_TOKEN needs to be readable by JS for WebSocket auth
  // REFRESH_TOKEN stays httpOnly for security
  const isAccessToken = name === 'ACCESS_TOKEN';
  cookieStore.set(name, value, {
    path: '/',
    httpOnly: !isAccessToken,
    sameSite: 'lax',
    secure: process.env.NEXT_PUBLIC_NODE_ENV === 'production',
    maxAge: maxAge,
  });
}

export async function getCookie({ name }: GetCookieParams): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value;
}

export async function deleteCookie({ name }: GetCookieParams) {
  const cookieStore = await cookies();
  cookieStore.set(name, '', {
    path: '/',
    maxAge: 0,
  });
}
