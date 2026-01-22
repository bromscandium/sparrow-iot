import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { NotificationRead, NotificationCreate } from '@/interfaces';
import { notificationApi } from '@/api/notifications';

interface NotificationState {
  notifications: NotificationRead[];
  loading: boolean;
  error?: string;
}

const initialState: NotificationState = {
  notifications: [],
  loading: false,
  error: undefined,
};

export const fetchNotificationsThunk = createAsyncThunk<
  NotificationRead[],
  void,
  { rejectValue: string }
>('notification/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await notificationApi.getAll();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const createNotificationThunk = createAsyncThunk<
  NotificationRead,
  NotificationCreate,
  { rejectValue: string }
>('notification/create', async (data, { rejectWithValue }) => {
  try {
    return await notificationApi.create(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const markNotificationReadThunk = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('notification/markRead', async (id, { rejectWithValue }) => {
  try {
    await notificationApi.markRead(id);
    return id;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const deleteNotificationThunk = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('notification/delete', async (id, { rejectWithValue }) => {
  try {
    return await notificationApi.delete(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = undefined;
    },
    addNotification: (state, action: PayloadAction<NotificationRead>) => {
      state.notifications.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotificationsThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchNotificationsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload;
      })
      .addCase(fetchNotificationsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createNotificationThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(createNotificationThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications.unshift(action.payload);
      })
      .addCase(createNotificationThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(markNotificationReadThunk.fulfilled, (state, action) => {
        const notification = state.notifications.find((n) => n.id === action.payload);
        if (notification) {
          notification.is_read = true;
        }
      })
      .addCase(deleteNotificationThunk.fulfilled, (state, action) => {
        state.notifications = state.notifications.filter((n) => n.id !== action.payload);
      });
  },
});

export const { clearError, addNotification } = notificationSlice.actions;
export const notificationsReducer = notificationSlice.reducer;
