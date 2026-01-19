import {UserSchema} from "@/interfaces/user";

export interface AuthData {
  email: string;
  password: string;
}
export interface AuthResult {
  success: boolean;
  error?: string;
  user?: UserSchema;
}

export interface TokenPayload {
  userId: string;
  exp: number;
  iat: number;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}
