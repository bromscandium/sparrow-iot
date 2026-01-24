import { SensorRead } from './sensors';

export interface DeviceCreate {
  id: number;
  name: string;
  location?: string;
}

export interface DeviceUpdate {
  name?: string;
  location?: string;
  offline_timeout?: number;
  alerts_enabled?: boolean;
  email_notifications?: boolean;
}

export interface DeviceRead {
  id: number;
  name: string;
  location: string;
  is_online: boolean;
  offline_timeout: number;
  alerts_enabled: boolean;
  email_notifications: boolean;
  last_seen: string | null;
  created_at: string;
  sensors: SensorRead[];
}
