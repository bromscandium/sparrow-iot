import { TokenPayload, Tokens } from '@/interfaces';

export const generateMockTokens = (userId: string): Tokens => {
  const now = Math.floor(Date.now() / 1000);

  const accessPayload: TokenPayload = {
    userId,
    iat: now,
    exp: now + 3600, // 1 hour
  };

  const refreshPayload: TokenPayload = {
    userId,
    iat: now,
    exp: now + 2592000, // 30 days
  };

  const accessToken = btoa(JSON.stringify(accessPayload));
  const refreshToken = btoa(JSON.stringify(refreshPayload));

  return { accessToken, refreshToken };
};

export const decodeToken = (token: string): TokenPayload | null => {
  try {
    const decoded = JSON.parse(atob(token));

    if (!decoded.userId || !decoded.exp || !decoded.iat) {
      return null;
    }

    const now = Math.floor(Date.now() / 1000);
    if (decoded.exp < now) {
      return null;
    }

    return decoded as TokenPayload;
  } catch {
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeToken(token);
  if (!decoded) return true;

  const now = Math.floor(Date.now() / 1000);
  return decoded.exp < now;
};
