import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SensorRead, SensorCreate, SensorUpdate, ReadingRead } from '@/interfaces';
import { sensorApi } from '@/api/sensors';

interface SensorState {
  sensors: SensorRead[];
  selectedSensor: SensorRead | null;
  readings: ReadingRead[];
  loading: boolean;
  error?: string;
}

const initialState: SensorState = {
  sensors: [],
  selectedSensor: null,
  readings: [],
  loading: false,
  error: undefined,
};

export const fetchSensorsByDeviceThunk = createAsyncThunk<
  SensorRead[],
  number,
  { rejectValue: string }
>('sensor/fetchByDevice', async (deviceId, { rejectWithValue }) => {
  try {
    return await sensorApi.getByDevice(deviceId);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const fetchSensorByIdThunk = createAsyncThunk<
  SensorRead,
  number,
  { rejectValue: string }
>('sensor/fetchById', async (id, { rejectWithValue }) => {
  try {
    return await sensorApi.getById(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const fetchSensorReadingsThunk = createAsyncThunk<
  ReadingRead[],
  { sensorId: number; start?: string; end?: string; limit?: number },
  { rejectValue: string }
>('sensor/fetchReadings', async ({ sensorId, start, end, limit }, { rejectWithValue }) => {
  try {
    return await sensorApi.getReadings(sensorId, start, end, limit);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const createSensorThunk = createAsyncThunk<
  SensorRead,
  { deviceId: number; data: SensorCreate },
  { rejectValue: string }
>('sensor/create', async ({ deviceId, data }, { rejectWithValue }) => {
  try {
    return await sensorApi.create(deviceId, data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const updateSensorThunk = createAsyncThunk<
  SensorRead,
  { id: number; data: SensorUpdate },
  { rejectValue: string }
>('sensor/update', async ({ id, data }, { rejectWithValue }) => {
  try {
    return await sensorApi.update(id, data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const deleteSensorThunk = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('sensor/delete', async (id, { rejectWithValue }) => {
  try {
    return await sensorApi.delete(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

const sensorSlice = createSlice({
  name: 'sensors',
  initialState,
  reducers: {
    setSelectedSensor: (state, action: PayloadAction<SensorRead | null>) => {
      state.selectedSensor = action.payload;
    },
    clearReadings: (state) => {
      state.readings = [];
    },
    clearError: (state) => {
      state.error = undefined;
    },
    updateSensorValue: (
      state,
      action: PayloadAction<{ deviceId: number; sensorName: string; value: number; status?: string }>
    ) => {
      const { sensorName, value, status } = action.payload;
      const timestamp = new Date().toISOString();

      const sensor = state.sensors.find((s) => s.name === sensorName);
      if (sensor) {
        sensor.current_value = value;
        sensor.last_updated = timestamp;
        if (status) sensor.status = status;
      }
      if (state.selectedSensor?.name === sensorName) {
        state.selectedSensor.current_value = value;
        state.selectedSensor.last_updated = timestamp;
        if (status) state.selectedSensor.status = status;

        // Add new reading to the readings array (prepend for most recent first)
        const newReading: ReadingRead = {
          id: -Date.now(), // Temporary negative id for WebSocket readings
          value,
          timestamp,
        };
        state.readings = [newReading, ...state.readings].slice(0, 100); // Keep max 100 readings
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSensorsByDeviceThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchSensorsByDeviceThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.sensors = action.payload;
      })
      .addCase(fetchSensorsByDeviceThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchSensorByIdThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchSensorByIdThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedSensor = action.payload;
      })
      .addCase(fetchSensorByIdThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchSensorReadingsThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchSensorReadingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.readings = action.payload;
      })
      .addCase(fetchSensorReadingsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createSensorThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(createSensorThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.sensors.push(action.payload);
      })
      .addCase(createSensorThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateSensorThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(updateSensorThunk.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.sensors.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.sensors[index] = action.payload;
        }
        if (state.selectedSensor?.id === action.payload.id) {
          state.selectedSensor = action.payload;
        }
      })
      .addCase(updateSensorThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteSensorThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(deleteSensorThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.sensors = state.sensors.filter((s) => s.id !== action.payload);
        if (state.selectedSensor?.id === action.payload) {
          state.selectedSensor = null;
        }
      })
      .addCase(deleteSensorThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedSensor, clearReadings, clearError, updateSensorValue } = sensorSlice.actions;
export const sensorsReducer = sensorSlice.reducer;
