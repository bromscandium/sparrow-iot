import { NextRequest, NextResponse } from 'next/server';

interface SetCookieParams {
  response: NextResponse;
  name: string;
  value: string;
  maxAge: number;
}

interface GetCookieParams {
  request: NextRequest;
  name: string;
}

interface DeleteCookieParams {
  response: NextResponse;
  name: string;
}

export const setCookie = ({ response, name, value, maxAge }: SetCookieParams) => {
  response.cookies.set(name, value, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge,
  });
};

export const getCookie = ({ request, name }: GetCookieParams) => {
  return request.cookies.get(name)?.value;
};

export const deleteCookie = ({ response, name }: DeleteCookieParams) => {
  response.cookies.set(name, '', { path: '/', maxAge: 0 });
};
