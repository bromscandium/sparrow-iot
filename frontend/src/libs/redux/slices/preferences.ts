import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { PreferencesSchema, PreferencesUpdate } from '@/interfaces';
import { preferencesApi } from '@/api/preferences';

interface PreferencesState {
  preferences: PreferencesSchema;
  loading: boolean;
  error?: string;
}

const defaultPreferences: PreferencesSchema = {
  theme: 'light',
  language: 'en',
  notifications: 'toast',
  displayFormat: 'default',
};

const initialState: PreferencesState = {
  preferences: defaultPreferences,
  loading: false,
  error: undefined,
};

export const fetchPreferencesThunk = createAsyncThunk<
  PreferencesSchema,
  void,
  { rejectValue: string }
>('preferences/fetch', async (_, { rejectWithValue }) => {
  try {
    return await preferencesApi.get();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const updatePreferencesThunk = createAsyncThunk<
  PreferencesSchema,
  PreferencesUpdate,
  { rejectValue: string }
>('preferences/update', async (data, { rejectWithValue }) => {
  try {
    return await preferencesApi.update(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const resetPreferencesThunk = createAsyncThunk<
  PreferencesSchema,
  void,
  { rejectValue: string }
>('preferences/reset', async (_, { rejectWithValue }) => {
  try {
    return await preferencesApi.reset();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<PreferencesSchema['theme']>) => {
      state.preferences.theme = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.preferences.language = action.payload;
    },
    setNotifications: (state, action: PayloadAction<PreferencesSchema['notifications']>) => {
      state.preferences.notifications = action.payload;
    },
    setDisplayFormat: (state, action: PayloadAction<PreferencesSchema['displayFormat']>) => {
      state.preferences.displayFormat = action.payload;
    },
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPreferencesThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchPreferencesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.preferences = action.payload;
      })
      .addCase(fetchPreferencesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updatePreferencesThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updatePreferencesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.preferences = action.payload;
      })
      .addCase(updatePreferencesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(resetPreferencesThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(resetPreferencesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.preferences = action.payload;
      })
      .addCase(resetPreferencesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setTheme,
  setLanguage,
  setNotifications,
  setDisplayFormat,
  clearError,
} = preferencesSlice.actions;

export const preferencesReducer = preferencesSlice.reducer;
