import axiosInstance from '@/libs/axios/axios';
import { ApiEndpoints } from '@/constants';
import { DeviceSchema, DeviceCreate, DeviceUpdate } from '@/interfaces';

export const devicesApi = {
  getAll: async (): Promise<DeviceSchema[]> => {
    const response = await axiosInstance.get<DeviceSchema[]>(ApiEndpoints.Devices.BASE);
    return response.data;
  },

  getById: async (id: string): Promise<DeviceSchema> => {
    const response = await axiosInstance.get<DeviceSchema>(ApiEndpoints.Devices.BY_ID(id));
    return response.data;
  },

  create: async (data: DeviceCreate): Promise<DeviceSchema> => {
    const response = await axiosInstance.post<DeviceSchema>(ApiEndpoints.Devices.BASE, data);
    return response.data;
  },

  update: async (id: string, data: DeviceUpdate): Promise<DeviceSchema> => {
    const response = await axiosInstance.put<DeviceSchema>(ApiEndpoints.Devices.BY_ID(id), data);
    return response.data;
  },

  delete: async (id: string): Promise<string> => {
    await axiosInstance.delete(ApiEndpoints.Devices.BY_ID(id));
    return id;
  },
};
