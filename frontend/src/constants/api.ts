export const ApiEndpoints = {
  Auth: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  Users: {
    ME: '/users/me',
    BY_ID: (id: string) => `/users/${id}`,
  },
  Devices: {
    BASE: '/devices',
    BY_ID: (id: string) => `/devices/${id}`,
  },
  Sensors: {
    BASE: '/sensors',
    BY_ID: (id: string) => `/sensors/${id}`,
    READINGS: (id: string) => `/sensors/${id}/readings`,
    TOGGLE: (id: string) => `/sensors/${id}/toggle`,
  },
  Preferences: {
    BASE: '/preferences',
    RESET: '/preferences/reset',
  },
};
