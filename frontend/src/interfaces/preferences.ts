import { Theme, NotificationType, DisplayFormat } from '@/types';

export interface PreferencesSchema {
  theme: Theme;
  language: string;
  notifications: NotificationType;
  displayFormat: DisplayFormat;
}

export interface PreferencesUpdate {
  theme?: Theme;
  language?: string;
  notifications?: NotificationType;
  displayFormat?: DisplayFormat;
}
