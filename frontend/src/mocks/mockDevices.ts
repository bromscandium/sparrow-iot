import { DeviceSchema } from '@/interfaces';
import { mockSensors } from './mockSensors';

const getSensorsByIds = (ids: string[]) => {
  return mockSensors.filter((sensor) => ids.includes(sensor.id));
};

export const mockDevices: DeviceSchema[] = [
  {
    id: '1',
    name: 'Living Room',
    location: 'Home',
    isOnline: true,
    lastSeen: new Date().toISOString(),
    sensorList: getSensorsByIds(['temp-01', 'humid-01', 'light-01', 'press-01']),
    notifications: {
      alertsEnabled: true,
      emailNotifications: false,
      inAppNotifications: true,
    },
    autoUpdateFirmware: false,
  },
  {
    id: '2',
    name: 'Bedroom',
    location: 'Home',
    isOnline: true,
    lastSeen: new Date().toISOString(),
    sensorList: getSensorsByIds(['temp-01', 'humid-01']),
    notifications: {
      alertsEnabled: true,
      emailNotifications: false,
      inAppNotifications: true,
    },
    autoUpdateFirmware: false,
  },
  {
    id: '3',
    name: 'Kitchen',
    location: 'Home',
    isOnline: false,
    lastSeen: new Date(Date.now() - 3600000).toISOString(),
    sensorList: getSensorsByIds(['temp-01', 'press-01']),
    notifications: {
      alertsEnabled: true,
      emailNotifications: false,
      inAppNotifications: true,
    },
    autoUpdateFirmware: false,
  },
];
