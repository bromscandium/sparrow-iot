import apiClient from '@/libs/http/client';
import { ApiEndpoints } from '@/constants';
import { LoginRequest, TokenResponse, RefreshRequest, UserCreate, UserRead } from '@/interfaces';

const authApi = {
  login: async (data: LoginRequest): Promise<TokenResponse> => {
    const response = await apiClient.post<TokenResponse>(ApiEndpoints.Auth.LOGIN, data);
    return response.data;
  },

  register: async (data: UserCreate): Promise<UserRead> => {
    const response = await apiClient.post<UserRead>(ApiEndpoints.Auth.REGISTER, data);
    return response.data;
  },

  refresh: async (refreshToken: string): Promise<TokenResponse> => {
    const response = await apiClient.post<TokenResponse>(ApiEndpoints.Auth.REFRESH, {
      refresh_token: refreshToken,
    } as RefreshRequest);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post(ApiEndpoints.Auth.LOGOUT);
  },

  me: async (): Promise<UserRead> => {
    const response = await apiClient.get<UserRead>(ApiEndpoints.Auth.ME);
    return response.data;
  },
};

export default authApi;
