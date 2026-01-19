import { AuthData, UserCreate, AuthResult } from '@/interfaces';
import { loginAction, registerAction, logoutAction } from '@/actions/auth';

export const authApi = {
  login: async (data: AuthData): Promise<AuthResult> => {
    return loginAction(data);
  },

  register: async (data: UserCreate): Promise<AuthResult> => {
    return registerAction(data);
  },

  logout: async (): Promise<void> => {
    await logoutAction();
  },
};
