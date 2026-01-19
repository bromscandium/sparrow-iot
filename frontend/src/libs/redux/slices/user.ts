import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { UserSchema, UserUpdate } from '@/interfaces';
import { userApi } from '@/api/user';
import { getCurrentUserAction } from '@/actions/auth';
import { getErrorMessage } from '@/helpers/errorHandler';

interface UserState {
  currentUser: UserSchema | null;
  loading: boolean;
  error?: string;
}

const initialState: UserState = {
  currentUser: null,
  loading: false,
  error: undefined,
};

export const fetchCurrentUserThunk = createAsyncThunk<
  UserSchema,
  void,
  { rejectValue: string }
>('user/fetchCurrent', async (_, { rejectWithValue }) => {
  try {
    const result = await getCurrentUserAction();
    if (!result.success || !result.user) {
      return rejectWithValue(result.error || 'Failed to fetch user');
    }
    return result.user;
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

export const updateUserThunk = createAsyncThunk<
  UserSchema,
  UserUpdate,
  { rejectValue: string }
>('user/update', async (data, { getState, rejectWithValue }) => {
  try {
    const state = getState() as { user: UserState };
    const currentUser = state.user.currentUser;

    if (!currentUser) {
      return rejectWithValue('No user logged in');
    }

    return await userApi.update(currentUser.id, data);
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return rejectWithValue(message);
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserSchema | null>) => {
      state.currentUser = action.payload;
    },
    updateUser: (state, action: PayloadAction<UserUpdate>) => {
      if (state.currentUser) {
        state.currentUser = {
          ...state.currentUser,
          ...action.payload,
          preferences: action.payload.preferences
            ? { ...state.currentUser.preferences, ...action.payload.preferences }
            : state.currentUser.preferences,
        };
      }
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
      .addCase(updateUserThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updateUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(updateUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setUser, updateUser, logout, clearError } = userSlice.actions;
export const userReducer = userSlice.reducer;
