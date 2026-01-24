'use server';

import { CookieNames, Periods, ApiEndpoints } from '@/constants';
import { deleteCookie, setCookie, getCookie } from '@/helpers/cookies';
import { LoginRequest, TokenResponse, UserRegister } from '@/interfaces/auth';

const API_URL = process.env.API_URL || process.env.NEXT_PUBLIC_API_URL;

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });


  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(error.detail || 'Request failed');
  }

  return res.json();
}

export async function loginAction(data: LoginRequest) {
  try {
    const response = await fetchApi<TokenResponse>(ApiEndpoints.Auth.LOGIN, {
      method: 'POST',
      body: JSON.stringify(data),
    });

    await setCookie({
      name: CookieNames.ACCESS_TOKEN,
      value: response.access_token,
      maxAge: Periods.HOUR,
    });

    await setCookie({
      name: CookieNames.REFRESH_TOKEN,
      value: response.refresh_token,
      maxAge: Periods.WEEK,
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Unknown error occurred.' };
  }
}

export async function registerAction(data: UserRegister) {
  try {
    await fetchApi(ApiEndpoints.Auth.REGISTER, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return await loginAction({ email: data.email, password: data.password });
  } catch (error: any) {
    return { success: false, error: error.message || 'Unknown error occurred.' };
  }
}

export async function refreshTokenAction() {
  try {
    const refreshToken = await getCookie({ name: CookieNames.REFRESH_TOKEN });
    if (!refreshToken) return { success: false, error: 'No refresh token' };

    const response = await fetchApi<TokenResponse>(ApiEndpoints.Auth.REFRESH, {
      method: 'POST',
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    await setCookie({
      name: CookieNames.ACCESS_TOKEN,
      value: response.access_token,
      maxAge: Periods.HOUR,
    });

    await setCookie({
      name: CookieNames.REFRESH_TOKEN,
      value: response.refresh_token,
      maxAge: Periods.WEEK,
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Token refresh failed.' };
  }
}

export async function logoutAction() {
  await deleteCookie({ name: CookieNames.ACCESS_TOKEN });
  await deleteCookie({ name: CookieNames.REFRESH_TOKEN });
}
