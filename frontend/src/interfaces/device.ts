import { SensorSchema } from '@/interfaces/sensor';

export interface DeviceSchema {
  id: string;
  name: string;
  location: string;
  isOnline: boolean;
  lastSeen: string;
  sensorList: SensorSchema[];
}

export interface DeviceCreate {
  name: string;
  location: string;
  orderNumber?: string;
  isOnline?: boolean;
}

export interface DeviceUpdate {
  name?: string;
  location?: string;
  isOnline?: boolean;
}