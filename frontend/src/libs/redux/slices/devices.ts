import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { DeviceRead, DeviceCreate, DeviceUpdate } from '@/interfaces';
import { deviceApi } from '@/api/devices';

// Store recent values for sparkline charts (max 20 values per sensor)
type RecentValuesMap = Record<string, number[]>; // key: `${deviceId}-${sensorName}`

interface DevicesState {
  devices: DeviceRead[];
  selectedDevice: DeviceRead | null;
  loading: boolean;
  error?: string;
  recentValues: RecentValuesMap;
}

const MAX_RECENT_VALUES = 50;

const initialState: DevicesState = {
  devices: [],
  selectedDevice: null,
  loading: false,
  error: undefined,
  recentValues: {},
};

export const fetchDevicesThunk = createAsyncThunk<
  DeviceRead[],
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
  DeviceRead,
  number,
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
  DeviceRead,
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
  DeviceRead,
  { id: number; data: DeviceUpdate },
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
  number,
  number,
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
  name: 'devices',
  initialState,
  reducers: {
    setDevices: (state, action: PayloadAction<DeviceRead[]>) => {
      state.devices = action.payload;
    },
    setSelectedDevice: (state, action: PayloadAction<DeviceRead | null>) => {
      state.selectedDevice = action.payload;
    },
    clearError: (state) => {
      state.error = undefined;
    },
    updateDeviceSensorValue: (
      state,
      action: PayloadAction<{ deviceId: number; sensorName: string; value: number; status?: string }>
    ) => {
      const { deviceId, sensorName, value, status } = action.payload;

      // Update recent values for sparkline
      const key = `${deviceId}-${sensorName}`;
      const existingValues = state.recentValues[key] || [];
      state.recentValues[key] = [...existingValues, value].slice(-MAX_RECENT_VALUES);

      const device = state.devices.find((d) => d.id === deviceId);
      if (device) {
        const sensor = device.sensors.find((s) => s.name === sensorName);
        if (sensor) {
          sensor.current_value = value;
          sensor.last_updated = new Date().toISOString();
          if (status) sensor.status = status;
        }
        device.is_online = true;
        device.last_seen = new Date().toISOString();
      }
      if (state.selectedDevice?.id === deviceId) {
        const sensor = state.selectedDevice.sensors.find((s) => s.name === sensorName);
        if (sensor) {
          sensor.current_value = value;
          sensor.last_updated = new Date().toISOString();
          if (status) sensor.status = status;
        }
        state.selectedDevice.is_online = true;
        state.selectedDevice.last_seen = new Date().toISOString();
      }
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

export const { setDevices, setSelectedDevice, clearError, updateDeviceSensorValue } = devicesSlice.actions;
export const devicesReducer = devicesSlice.reducer;
