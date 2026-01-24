export interface NotificationCreate {
  message: string;
}

export interface NotificationRead {
  id: number;
  message: string;
  is_read: boolean;
  created_at: string;
}
