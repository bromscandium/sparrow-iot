import apiClient from '@/libs/http/client';
import { ApiEndpoints } from '@/constants';
import { SensorRead, SensorCreate, SensorUpdate, ReadingRead } from '@/interfaces';

export const sensorApi = {
  getByDevice: async (deviceId: number): Promise<SensorRead[]> => {
    const response = await apiClient.get<SensorRead[]>(ApiEndpoints.Sensors.BY_DEVICE(deviceId));
    return response.data;
  },

  getById: async (id: number): Promise<SensorRead> => {
    const response = await apiClient.get<SensorRead>(ApiEndpoints.Sensors.BY_ID(id));
    return response.data;
  },

  create: async (deviceId: number, data: SensorCreate): Promise<SensorRead> => {
    const response = await apiClient.post<SensorRead>(ApiEndpoints.Sensors.BY_DEVICE(deviceId), data);
    return response.data;
  },

  update: async (id: number, data: SensorUpdate): Promise<SensorRead> => {
    const response = await apiClient.put<SensorRead>(ApiEndpoints.Sensors.BY_ID(id), data);
    return response.data;
  },

  delete: async (id: number): Promise<number> => {
    await apiClient.delete(ApiEndpoints.Sensors.BY_ID(id));
    return id;
  },

  getReadings: async (sensorId: number, start?: string, end?: string, limit?: number): Promise<ReadingRead[]> => {
    const params = new URLSearchParams();
    if (start) params.append('start', start);
    if (end) params.append('end', end);
    if (limit) params.append('limit', limit.toString());

    const url = `${ApiEndpoints.Readings.BY_SENSOR(sensorId)}${params.toString() ? `?${params}` : ''}`;
    const response = await apiClient.get<ReadingRead[]>(url);
    return response.data;
  },
};
