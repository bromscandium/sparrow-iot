import axiosInstance from '@/libs/axios/axios';
import { ApiEndpoints } from '@/constants';
import { UserSchema, UserUpdate } from '@/interfaces';

export const userApi = {
  getCurrent: async (): Promise<UserSchema> => {
    const response = await axiosInstance.get<UserSchema>(ApiEndpoints.Users.ME);
    return response.data;
  },

  update: async (userId: string, data: UserUpdate): Promise<UserSchema> => {
    const response = await axiosInstance.put<UserSchema>(ApiEndpoints.Users.BY_ID(userId), data);
    return response.data;
  },
};
