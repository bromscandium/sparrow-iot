import apiClient from '@/libs/http/client';
import { ApiEndpoints } from '@/constants';
import { NotificationRead, NotificationCreate } from '@/interfaces';

export const notificationApi = {
  getAll: async (): Promise<NotificationRead[]> => {
    const response = await apiClient.get<NotificationRead[]>(ApiEndpoints.Notifications.BASE);
    return response.data;
  },

  create: async (data: NotificationCreate): Promise<NotificationRead> => {
    const response = await apiClient.post<NotificationRead>(ApiEndpoints.Notifications.BASE, data);
    return response.data;
  },

  markRead: async (id: number): Promise<void> => {
    await apiClient.post(ApiEndpoints.Notifications.MARK_READ(id));
  },

  delete: async (id: number): Promise<number> => {
    await apiClient.delete(ApiEndpoints.Notifications.BY_ID(id));
    return id;
  },
};
