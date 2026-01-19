import axiosInstance from '@/libs/axios/axios';
import { ApiEndpoints } from '@/constants';
import { SensorSchema, SensorReading, SensorCreate, SensorUpdate } from '@/interfaces';

export const sensorsApi = {
  getAll: async (): Promise<SensorSchema[]> => {
    const response = await axiosInstance.get<SensorSchema[]>(ApiEndpoints.Sensors.BASE);
    return response.data;
  },

  getById: async (id: string): Promise<SensorSchema> => {
    const response = await axiosInstance.get<SensorSchema>(ApiEndpoints.Sensors.BY_ID(id));
    return response.data;
  },

  getReadings: async (sensorId: string): Promise<SensorReading[]> => {
    const response = await axiosInstance.get<SensorReading[]>(ApiEndpoints.Sensors.READINGS(sensorId));
    return response.data;
  },

  create: async (data: SensorCreate): Promise<SensorSchema> => {
    const response = await axiosInstance.post<SensorSchema>(ApiEndpoints.Sensors.BASE, data);
    return response.data;
  },

  update: async (id: string, data: SensorUpdate): Promise<SensorSchema> => {
    const response = await axiosInstance.put<SensorSchema>(ApiEndpoints.Sensors.BY_ID(id), data);
    return response.data;
  },

  delete: async (id: string): Promise<string> => {
    await axiosInstance.delete(ApiEndpoints.Sensors.BY_ID(id));
    return id;
  },

  toggleEnabled: async (id: string): Promise<SensorSchema> => {
    const response = await axiosInstance.patch<SensorSchema>(ApiEndpoints.Sensors.TOGGLE(id));
    return response.data;
  },
};
