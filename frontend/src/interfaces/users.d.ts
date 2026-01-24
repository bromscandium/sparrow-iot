import { Roles } from "@/types";

export interface UserCreate {
  name: string;
  email: string;
  password: string;
}

export interface UserUpdate {
  name?: string;
  email?: string;
  password?: string;
}

export interface UserRead {
  id: number;
  email: string;
  name: string;
  role: Roles;
  created_at: string;
}

export interface UserReadAll {
  users: UserRead[];
}
