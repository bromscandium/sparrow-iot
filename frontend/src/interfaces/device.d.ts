import { SensorSchema } from '@/interfaces/sensor';

export interface NotificationSettings {
  alertsEnabled: boolean;
  emailNotifications: boolean;
  inAppNotifications: boolean;
}

export interface DeviceSchema {
  id: string;
  name: string;
  location: string;
  isOnline: boolean;
  lastSeen: string;
  sensorList: SensorSchema[];
  notifications: NotificationSettings;
  autoUpdateFirmware: boolean;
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
  notifications?: Partial<NotificationSettings>;
  autoUpdateFirmware?: boolean;
}
