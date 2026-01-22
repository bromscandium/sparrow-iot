export const ApiEndpoints = {
  Auth: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  Users: {
    BASE: '/users/',
    BY_ID: (id: number) => `/users/${id}`,
  },
  Devices: {
    BASE: '/devices/',
    BY_ID: (id: number) => `/devices/${id}`,
    CONTROL: (deviceId: number, actuator: string) => `/devices/${deviceId}/control/${actuator}`,
  },
  Sensors: {
    BASE: '/sensors/',
    BY_ID: (id: number) => `/sensors/${id}`,
    BY_DEVICE: (deviceId: number) => `/sensors/device/${deviceId}`,
  },
  Readings: {
    BY_SENSOR: (sensorId: number) => `/readings/sensor/${sensorId}`,
  },
  Notifications: {
    BASE: '/notifications/',
    BY_ID: (id: number) => `/notifications/${id}`,
    MARK_READ: (id: number) => `/notifications/${id}/read`,
  },
};
