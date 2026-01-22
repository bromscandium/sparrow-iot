import { Roles } from "@/types";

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
}

export interface UserRead {
  id: number;
  email: string;
  name: string;
  phone: string | null;
  avatar: string | null;
  role: Roles;
  created_at: string;
  createdAt?: string;
}

export interface UserReadAll {
  users: UserRead[];
}
