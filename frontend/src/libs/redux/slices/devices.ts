import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DeviceSchema, DeviceCreate, DeviceUpdate } from '@/interfaces';
import { devicesApi } from '@/api/devices';

interface DevicesState {
  devices: DeviceSchema[];
  selectedDevice: DeviceSchema | null;
  loading: boolean;
  error?: string;
}

const initialState: DevicesState = {
  devices: [],
  selectedDevice: null,
  loading: false,
  error: undefined,
};

export const fetchDevicesThunk = createAsyncThunk<
  DeviceSchema[],
  void,
  { rejectValue: string }
>('devices/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await devicesApi.getAll();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const fetchDeviceByIdThunk = createAsyncThunk<
  DeviceSchema,
  string,
  { rejectValue: string }
>('devices/fetchById', async (id, { rejectWithValue }) => {
  try {
    return await devicesApi.getById(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const createDeviceThunk = createAsyncThunk<
  DeviceSchema,
  DeviceCreate,
  { rejectValue: string }
>('devices/create', async (data, { rejectWithValue }) => {
  try {
    return await devicesApi.create(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const updateDeviceThunk = createAsyncThunk<
  DeviceSchema,
  { id: string; data: DeviceUpdate },
  { rejectValue: string }
>('devices/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    return await devicesApi.update(id, data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const deleteDeviceThunk = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('devices/delete', async (id, { rejectWithValue }) => {
  try {
    return await devicesApi.delete(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

const devicesSlice = createSlice({
  name: 'devices',
  initialState,
  reducers: {
    setSelectedDevice: (state, action: PayloadAction<DeviceSchema | null>) => {
      state.selectedDevice = action.payload;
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
        state.devices = action.payload;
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
        state.devices.push(action.payload);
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
        const index = state.devices.findIndex((d) => d.id === action.payload.id);
        if (index !== -1) {
          state.devices[index] = action.payload;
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
        state.devices = state.devices.filter((d) => d.id !== action.payload);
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

export const { setSelectedDevice, clearError } = devicesSlice.actions;
export const devicesReducer = devicesSlice.reducer;
