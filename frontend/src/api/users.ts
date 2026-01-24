import apiClient from '@/libs/http/client';
import { ApiEndpoints } from '@/constants';
import { UserRead, UserUpdate } from '@/interfaces';

export const userApi = {
  getAll: async (): Promise<UserRead[]> => {
    const response = await apiClient.get<UserRead[]>(ApiEndpoints.Users.BASE);
    return response.data;
  },

  getById: async (id: number): Promise<UserRead> => {
    const response = await apiClient.get<UserRead>(ApiEndpoints.Users.BY_ID(id));
    return response.data;
  },

  update: async (id: number, data: UserUpdate): Promise<UserRead> => {
    const response = await apiClient.put<UserRead>(ApiEndpoints.Users.BY_ID(id), data);
    return response.data;
  },

  delete: async (id: number): Promise<number> => {
    await apiClient.delete(ApiEndpoints.Users.BY_ID(id));
    return id;
  },
};
