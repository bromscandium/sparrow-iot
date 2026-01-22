import { SensorRead } from './sensors';

export interface DeviceCreate {
  name: string;
  location?: string;
}

export interface DeviceUpdate {
  name?: string;
  location?: string;
  alerts_enabled?: boolean;
  email_notifications?: boolean;
  auto_update_firmware?: boolean;
}

export interface DeviceRead {
  id: number;
  name: string;
  location: string;
  is_online: boolean;
  last_seen: string | null;
  created_at: string;
  alerts_enabled: boolean;
  email_notifications: boolean;
  auto_update_firmware: boolean;
  sensors: SensorRead[];
}
