import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthData, AuthResult, UserSchema, UserCreate } from '@/interfaces';
import { authApi } from '@/api/auth';
import { getErrorMessage } from '@/helpers/errorHandler';

interface AuthErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  name?: string;
  general?: string;
}

interface LoginFormState extends AuthData {
  errors: AuthErrors;
  isLoading: boolean;
}

interface RegisterFormState extends AuthData {
  name: string;
  confirmPassword: string;
  errors: AuthErrors;
  isLoading: boolean;
}

interface AuthState {
  login: LoginFormState;
  register: RegisterFormState;
}

const initialState: AuthState = {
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
  UserSchema,
  AuthData,
  { rejectValue: string }
>('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const result: AuthResult = await authApi.login(credentials);
    if (!result.success || !result.user) {
      return rejectWithValue(result.error || 'Login failed');
    }
    return result.user;
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

export const registerThunk = createAsyncThunk<
  UserSchema,
  UserCreate,
  { rejectValue: string }
>('auth/register', async (data, { rejectWithValue }) => {
  try {
    const result: AuthResult = await authApi.register(data);
    if (!result.success || !result.user) {
      return rejectWithValue(result.error || 'Registration failed');
    }
    return result.user;
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

export const logoutThunk = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
    } catch (error: unknown) {
      const message = getErrorMessage(error);
      return rejectWithValue(message);
    }
  }
);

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
    setLoginLoading: (state, action: PayloadAction<boolean>) => {
      state.login.isLoading = action.payload;
    },
    resetLoginForm: (state) => {
      state.login = initialState.login;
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
    setRegisterLoading: (state, action: PayloadAction<boolean>) => {
      state.register.isLoading = action.payload;
    },
    resetRegisterForm: (state) => {
      state.register = initialState.register;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.login.isLoading = true;
        state.login.errors = {};
      })
      .addCase(loginThunk.fulfilled, (state) => {
        state.login.isLoading = false;
        state.login = initialState.login;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.login.isLoading = false;
        state.login.errors = { general: action.payload };
      })
      .addCase(registerThunk.pending, (state) => {
        state.register.isLoading = true;
        state.register.errors = {};
      })
      .addCase(registerThunk.fulfilled, (state) => {
        state.register.isLoading = false;
        state.register = initialState.register;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.register.isLoading = false;
        state.register.errors = { general: action.payload };
      });
  },
});

export const {
  setLoginEmail,
  setLoginPassword,
  setLoginErrors,
  setLoginLoading,
  resetLoginForm,
  setRegisterEmail,
  setRegisterPassword,
  setRegisterConfirmPassword,
  setRegisterName,
  setRegisterErrors,
  setRegisterLoading,
  resetRegisterForm,
} = authSlice.actions;

export const authReducer = authSlice.reducer;
