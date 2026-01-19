import axiosInstance from '@/libs/axios/axios';
import { ApiEndpoints } from '@/constants';
import { PreferencesSchema, PreferencesUpdate } from '@/interfaces';

export const preferencesApi = {
  get: async (): Promise<PreferencesSchema> => {
    const response = await axiosInstance.get<PreferencesSchema>(ApiEndpoints.Preferences.BASE);
    return response.data;
  },

  update: async (data: PreferencesUpdate): Promise<PreferencesSchema> => {
    const response = await axiosInstance.put<PreferencesSchema>(ApiEndpoints.Preferences.BASE, data);
    return response.data;
  },

  reset: async (): Promise<PreferencesSchema> => {
    const response = await axiosInstance.post<PreferencesSchema>(ApiEndpoints.Preferences.RESET);
    return response.data;
  },
};
