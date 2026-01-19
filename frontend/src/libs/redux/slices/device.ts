import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DeviceSchema, DeviceCreate, DeviceUpdate } from '@/interfaces';
import { deviceApi } from '@/api/device';

interface DevicesState {
  device: DeviceSchema[];
  selectedDevice: DeviceSchema | null;
  loading: boolean;
  error?: string;
}

const initialState: DevicesState = {
  device: [],
  selectedDevice: null,
  loading: false,
  error: undefined,
};

export const fetchDevicesThunk = createAsyncThunk<
  DeviceSchema[],
  void,
  { rejectValue: string }
>('device/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await deviceApi.getAll();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const fetchDeviceByIdThunk = createAsyncThunk<
  DeviceSchema,
  string,
  { rejectValue: string }
>('device/fetchById', async (id, { rejectWithValue }) => {
  try {
    return await deviceApi.getById(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const createDeviceThunk = createAsyncThunk<
  DeviceSchema,
  DeviceCreate,
  { rejectValue: string }
>('device/create', async (data, { rejectWithValue }) => {
  try {
    return await deviceApi.create(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const updateDeviceThunk = createAsyncThunk<
  DeviceSchema,
  { id: string; data: DeviceUpdate },
  { rejectValue: string }
>('device/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    return await deviceApi.update(id, data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const deleteDeviceThunk = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('device/delete', async (id, { rejectWithValue }) => {
  try {
    return await deviceApi.delete(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

const devicesSlice = createSlice({
  name: 'device',
  initialState,
  reducers: {
    setDevices: (state, action: PayloadAction<DeviceSchema[]>) => {
      state.device = action.payload;
    },
    setSelectedDevice: (state, action: PayloadAction<DeviceSchema | null>) => {
      state.selectedDevice = action.payload;
    },
    updateDevice: (state, action: PayloadAction<{ id: string; data: DeviceUpdate }>) => {
      const { id, data } = action.payload;
      const index = state.device.findIndex((d) => d.id === id);
      if (index !== -1) {
        const device = state.device[index];
        state.device[index] = {
          ...device,
          ...data,
          notifications: data.notifications
            ? { ...device.notifications, ...data.notifications }
            : device.notifications,
        };
      }
      if (state.selectedDevice?.id === id) {
        state.selectedDevice = {
          ...state.selectedDevice,
          ...data,
          notifications: data.notifications
            ? { ...state.selectedDevice.notifications, ...data.notifications }
            : state.selectedDevice.notifications,
        };
      }
    },
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDevicesThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchDevicesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.device = action.payload;
      })
      .addCase(fetchDevicesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchDeviceByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchDeviceByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedDevice = action.payload;
      })
      .addCase(fetchDeviceByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createDeviceThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(createDeviceThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.device.push(action.payload);
      })
      .addCase(createDeviceThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateDeviceThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updateDeviceThunk.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.device.findIndex((d) => d.id === action.payload.id);
        if (index !== -1) {
          state.device[index] = action.payload;
        }
        if (state.selectedDevice?.id === action.payload.id) {
          state.selectedDevice = action.payload;
        }
      })
      .addCase(updateDeviceThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteDeviceThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(deleteDeviceThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.device = state.device.filter((d) => d.id !== action.payload);
        if (state.selectedDevice?.id === action.payload) {
          state.selectedDevice = null;
        }
      })
      .addCase(deleteDeviceThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setDevices, setSelectedDevice, updateDevice, clearError } = devicesSlice.actions;
export const devicesReducer = devicesSlice.reducer;
