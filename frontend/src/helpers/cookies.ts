'use server';

import { cookies } from 'next/headers';

interface SetCookieParams {
  name: string;
  value: string;
  maxAge: number;
}

export const setCookie = async ({ name, value, maxAge }: SetCookieParams) => {
  const cookieStore = await cookies();
  cookieStore.set(name, value, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge,
  });
};

export const getCookie = async ({ name }: { name: string }) => {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value;
};

export const deleteCookie = async ({ name }: { name: string }) => {
  const cookieStore = await cookies();
  cookieStore.set(name, '', { path: '/', maxAge: 0 });
};
