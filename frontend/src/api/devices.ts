import apiClient from '@/libs/http/client';
import { ApiEndpoints } from '@/constants';
import { DeviceRead, DeviceCreate, DeviceUpdate } from '@/interfaces';

export const deviceApi = {
  getAll: async (): Promise<DeviceRead[]> => {
    const response = await apiClient.get<DeviceRead[]>(ApiEndpoints.Devices.BASE);
    return response.data;
  },

  getById: async (id: number): Promise<DeviceRead> => {
    const response = await apiClient.get<DeviceRead>(ApiEndpoints.Devices.BY_ID(id));
    return response.data;
  },

  create: async (data: DeviceCreate): Promise<DeviceRead> => {
    const response = await apiClient.post<DeviceRead>(ApiEndpoints.Devices.BASE, data);
    return response.data;
  },

  update: async (id: number, data: DeviceUpdate): Promise<DeviceRead> => {
    const response = await apiClient.put<DeviceRead>(ApiEndpoints.Devices.BY_ID(id), data);
    return response.data;
  },

  delete: async (id: number): Promise<number> => {
    await apiClient.delete(ApiEndpoints.Devices.BY_ID(id));
    return id;
  },

  control: async (deviceId: number, actuator: string, payload: Record<string, unknown>): Promise<void> => {
    await apiClient.post(ApiEndpoints.Devices.CONTROL(deviceId, actuator), payload);
  },
};
