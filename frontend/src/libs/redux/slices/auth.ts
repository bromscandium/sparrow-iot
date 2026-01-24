import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { LoginRequest, UserRegister } from '@/interfaces/auth';
import { UserRead } from '@/interfaces';
import { loginAction, registerAction, logoutAction, refreshTokenAction } from '@/actions/auth';
import authApi from '@/api/auth';

interface AuthErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  name?: string;
  general?: string;
}

interface LoginFormState extends LoginRequest {
  errors: AuthErrors;
  isLoading: boolean;
}

interface RegisterFormState extends LoginRequest {
  name: string;
  confirmPassword: string;
  errors: AuthErrors;
  isLoading: boolean;
}

interface AuthState {
  user: UserRead | null;
  isLoading: boolean;
  login: LoginFormState;
  register: RegisterFormState;
}

const initialState: AuthState = {
  user: null,
  isLoading: true,
  login: {
    email: '',
    password: '',
    errors: {},
    isLoading: false,
  },
  register: {
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
    errors: {},
    isLoading: false,
  },
};

export const loginThunk = createAsyncThunk<
  UserRead,
  LoginRequest,
  { rejectValue: string }
>('auth/login', async (credentials, { rejectWithValue, dispatch }) => {
  const result = await loginAction(credentials);

  if (!result.success) {
    return rejectWithValue(result.error || 'Login failed');
  }
  const user = await authApi.me();
  dispatch({ type: 'user/setUser', payload: user });
  return user;
});

export const registerThunk = createAsyncThunk<
  UserRead,
  UserRegister,
  { rejectValue: string }
>('auth/register', async (data, { rejectWithValue, dispatch }) => {
  const result = await registerAction(data);
  if (!result.success) {
    return rejectWithValue(result.error || 'Registration failed');
  }
  const user = await authApi.me();
  dispatch({ type: 'user/setUser', payload: user });
  return user;
});

export const logoutThunk = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logout',
  async (_, { dispatch }) => {
    await logoutAction();
    dispatch({ type: 'RESET' });
  }
);

export const refreshThunk = createAsyncThunk<
  UserRead,
  void,
  { rejectValue: string }
>('auth/refresh', async (_, { rejectWithValue, dispatch }) => {
  const result = await refreshTokenAction();
  if (!result.success) {
    return rejectWithValue(result.error || 'Token refresh failed');
  }
  const user = await authApi.me();
  dispatch({ type: 'user/setUser', payload: user });
  return user;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoginEmail: (state, action: PayloadAction<string>) => {
      state.login.email = action.payload;
    },
    setLoginPassword: (state, action: PayloadAction<string>) => {
      state.login.password = action.payload;
    },
    setLoginErrors: (state, action: PayloadAction<AuthErrors>) => {
      state.login.errors = action.payload;
    },
    setRegisterEmail: (state, action: PayloadAction<string>) => {
      state.register.email = action.payload;
    },
    setRegisterPassword: (state, action: PayloadAction<string>) => {
      state.register.password = action.payload;
    },
    setRegisterConfirmPassword: (state, action: PayloadAction<string>) => {
      state.register.confirmPassword = action.payload;
    },
    setRegisterName: (state, action: PayloadAction<string>) => {
      state.register.name = action.payload;
    },
    setRegisterErrors: (state, action: PayloadAction<AuthErrors>) => {
      state.register.errors = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.login.isLoading = true;
        state.login.errors = {};
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.login.isLoading = false;
        state.login = initialState.login;
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.login.isLoading = false;
        state.login.errors = { general: action.payload };
      })
      .addCase(registerThunk.pending, (state) => {
        state.register.isLoading = true;
        state.register.errors = {};
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.register.isLoading = false;
        state.register = initialState.register;
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.register.isLoading = false;
        state.register.errors = { general: action.payload };
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
      })
      .addCase(refreshThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(refreshThunk.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
      });
  },
});

export const {
  setLoginEmail,
  setLoginPassword,
  setLoginErrors,
  setRegisterEmail,
  setRegisterPassword,
  setRegisterConfirmPassword,
  setRegisterName,
  setRegisterErrors,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
