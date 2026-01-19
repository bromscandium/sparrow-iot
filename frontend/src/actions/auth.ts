'use server';

import { CookieNames, Periods } from '@/constants';
import { deleteCookie, setCookie, getCookie } from '@/helpers/cookies';
import { validateCredentials, isEmailRegistered, addMockUser, findUserById, getUserWithoutPassword } from '@/mocks/mockUsers';
import { generateMockTokens, decodeToken } from '@/mocks/mockTokens';
import { AuthData, UserCreate, AuthResult } from '@/interfaces';
import { getErrorMessage } from '@/helpers/errorHandler';

export const loginAction = async (data: AuthData): Promise<AuthResult> => {
  try {
    const result = validateCredentials(data.email, data.password);

    if (!result.success) {
      return { success: false, error: result.error };
    }

    const tokens = generateMockTokens(result.user.id);

    await setCookie({
      name: CookieNames.REFRESH_TOKEN,
      value: tokens.refreshToken,
      maxAge: Periods.MONTH,
    });

    await setCookie({
      name: CookieNames.ACCESS_TOKEN,
      value: tokens.accessToken,
      maxAge: Periods.HOUR,
    });

    return { success: true, user: result.user };
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return { success: false, error: message };
  }
};

export const registerAction = async (data: UserCreate): Promise<AuthResult> => {
  try {
    if (isEmailRegistered(data.email)) {
      return { success: false, error: 'An account with this email already exists' };
    }

    const newUser = addMockUser({
      email: data.email,
      password: data.password,
      name: data.name,
    });

    const tokens = generateMockTokens(newUser.id);

    await setCookie({
      name: CookieNames.REFRESH_TOKEN,
      value: tokens.refreshToken,
      maxAge: Periods.MONTH,
    });

    await setCookie({
      name: CookieNames.ACCESS_TOKEN,
      value: tokens.accessToken,
      maxAge: Periods.HOUR,
    });

    return { success: true, user: newUser };
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return { success: false, error: message };
  }
};

export const logoutAction = async (): Promise<void> => {
  await deleteCookie({ name: CookieNames.REFRESH_TOKEN });
  await deleteCookie({ name: CookieNames.ACCESS_TOKEN });
};

export const getCurrentUserAction = async (): Promise<AuthResult> => {
  try {
    const accessToken = await getCookie({ name: CookieNames.ACCESS_TOKEN });

    if (!accessToken) {
      return { success: false, error: 'No access token found' };
    }

    const payload = decodeToken(accessToken);

    if (!payload) {
      return { success: false, error: 'Invalid or expired token' };
    }

    const user = findUserById(payload.userId);

    if (!user) {
      return { success: false, error: 'User not found' };
    }

    return { success: true, user: getUserWithoutPassword(user) };
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return { success: false, error: message };
  }
};
