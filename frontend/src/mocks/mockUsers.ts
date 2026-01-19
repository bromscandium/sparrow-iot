import { UserSchema, UserPreferences } from '@/interfaces';

interface MockUser extends UserSchema {
  password: string;
}

const defaultPreferences: UserPreferences = {
  theme: 'light',
  language: 'en',
  notifications: 'toast',
  displayFormat: 'default',
};

export const mockUsers: MockUser[] = [
  {
    id: 'user-1',
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User',
    avatar: undefined,
    createdAt: '2024-01-15T10:00:00.000Z',
    role: 'admin',
    preferences: { ...defaultPreferences },
  },
  {
    id: 'user-2',
    email: 'john@example.com',
    password: 'password123',
    name: 'John Doe',
    avatar: undefined,
    createdAt: '2024-02-20T14:30:00.000Z',
    role: 'user',
    preferences: { ...defaultPreferences },
  },
  {
    id: 'user-3',
    email: 'jane@example.com',
    password: 'password123',
    name: 'Jane Smith',
    avatar: undefined,
    createdAt: '2024-03-10T09:15:00.000Z',
    role: 'user',
    preferences: { ...defaultPreferences },
  },
  {
    id: 'user-4',
    email: 'demo@example.com',
    password: 'demo',
    name: 'Demo User',
    avatar: undefined,
    createdAt: '2024-06-01T12:00:00.000Z',
    role: 'user',
    preferences: { ...defaultPreferences },
  },
];

export const getUserWithoutPassword = (user: MockUser): UserSchema => {
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

export const findUserByEmail = (email: string): MockUser | undefined => {
  return mockUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
};

export const findUserById = (id: string): MockUser | undefined => {
  return mockUsers.find((user) => user.id === id);
};

export const validateCredentials = (
  email: string,
  password: string
): { success: true; user: UserSchema } | { success: false; error: string } => {
  const user = findUserByEmail(email);

  if (!user) {
    return { success: false, error: 'No account found with this email address' };
  }

  if (user.password !== password) {
    return { success: false, error: 'Incorrect password' };
  }

  return { success: true, user: getUserWithoutPassword(user) };
};

export const isEmailRegistered = (email: string): boolean => {
  return mockUsers.some((user) => user.email.toLowerCase() === email.toLowerCase());
};

export const addMockUser = (data: { email: string; password: string; name: string }): UserSchema => {
  const newUser: MockUser = {
    id: `user-${Date.now()}`,
    email: data.email,
    password: data.password,
    name: data.name,
    avatar: undefined,
    createdAt: new Date().toISOString(),
    role: 'user',
    preferences: { ...defaultPreferences },
  };

  mockUsers.push(newUser);
  return getUserWithoutPassword(newUser);
};
