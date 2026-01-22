import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { UserRead, UserUpdate } from '@/interfaces';
import { userApi } from '@/api/users';
import authApi from '@/api/auth';
import { getErrorMessage } from '@/helpers/errorHandler';

interface UserState {
  currentUser: UserRead | null;
  users: UserRead[];
  loading: boolean;
  error?: string;
}

const initialState: UserState = {
  currentUser: null,
  users: [],
  loading: true,
  error: undefined,
};

export const fetchCurrentUserThunk = createAsyncThunk<
  UserRead,
  void,
  { rejectValue: string }
>('user/fetchCurrent', async (_, { rejectWithValue }) => {
  try {
    return await authApi.me();
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

export const fetchUsersThunk = createAsyncThunk<
  UserRead[],
  void,
  { rejectValue: string }
>('user/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await userApi.getAll();
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

export const updateUserThunk = createAsyncThunk<
  UserRead,
  { id: number; data: UserUpdate },
  { rejectValue: string }
>('user/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    return await userApi.update(id, data);
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

export const deleteUserThunk = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('user/delete', async (id, { rejectWithValue }) => {
  try {
    return await userApi.delete(id);
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserRead | null>) => {
      state.currentUser = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
      state.error = undefined;
    },
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUserThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchCurrentUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(fetchCurrentUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchUsersThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchUsersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateUserThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        if (state.currentUser?.id === action.payload.id) {
          state.currentUser = action.payload;
        }
        const index = state.users.findIndex((u) => u.id === action.payload.id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(updateUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUserThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((u) => u.id !== action.payload);
      })
      .addCase(deleteUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setUser, logout, clearError } = userSlice.actions;
export const userReducer = userSlice.reducer;
