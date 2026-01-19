import { Theme, NotificationType, DisplayFormat } from '@/types';

export interface UserPreferences {
  theme: Theme;
  language: string;
  notifications: NotificationType;
  displayFormat: DisplayFormat;
}

export interface UserSchema {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
  role: string;
  preferences: UserPreferences;
}

export interface UserCreate {
  name: string;
  email: string;
  password: string;
}

export interface UserUpdate {
  name?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  preferences?: Partial<UserPreferences>;
}
