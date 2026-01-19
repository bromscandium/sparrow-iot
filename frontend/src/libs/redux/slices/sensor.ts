import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { SensorSchema, SensorCreate, SensorUpdate, SensorReading } from '@/interfaces';
import { sensorApi } from '@/api/sensor';

interface SensorState {
  sensor: SensorSchema[];
  selectedSensor: SensorSchema | null;
  readings: SensorReading[];
  loading: boolean;
  error?: string;
}

const initialState: SensorState = {
  sensor: [],
  selectedSensor: null,
  readings: [],
  loading: false,
  error: undefined,
};

export const fetchSensorsThunk = createAsyncThunk<
  SensorSchema[],
  void,
  { rejectValue: string }
>('sensor/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await sensorApi.getAll();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const fetchSensorByIdThunk = createAsyncThunk<
  SensorSchema,
  string,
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
  SensorReading[],
  string,
  { rejectValue: string }
>('sensor/fetchReadings', async (sensorId, { rejectWithValue }) => {
  try {
    return await sensorApi.getReadings(sensorId);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const createSensorThunk = createAsyncThunk<
  SensorSchema,
  SensorCreate,
  { rejectValue: string }
>('sensor/create', async (data, { rejectWithValue }) => {
  try {
    return await sensorApi.create(data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const updateSensorThunk = createAsyncThunk<
  SensorSchema,
  { id: string; data: SensorUpdate },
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
  string,
  string,
  { rejectValue: string }
>('sensor/delete', async (id, { rejectWithValue }) => {
  try {
    return await sensorApi.delete(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

export const toggleSensorEnabledThunk = createAsyncThunk<
  SensorSchema,
  string,
  { rejectValue: string }
>('sensor/toggleEnabled', async (id, { rejectWithValue }) => {
  try {
    return await sensorApi.toggleEnabled(id);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return rejectWithValue(message);
  }
});

const sensorSlice = createSlice({
  name: 'sensor',
  initialState,
  reducers: {
    setSelectedSensor: (state, action: PayloadAction<SensorSchema | null>) => {
      state.selectedSensor = action.payload;
    },
    clearReadings: (state) => {
      state.readings = [];
    },
    clearError: (state) => {
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSensorsThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchSensorsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.sensor = action.payload;
      })
      .addCase(fetchSensorsThunk.rejected, (state, action) => {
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
        state.sensor.push(action.payload);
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
        const index = state.sensor.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.sensor[index] = action.payload;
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
        state.sensor = state.sensor.filter((s) => s.id !== action.payload);
        if (state.selectedSensor?.id === action.payload) {
          state.selectedSensor = null;
        }
      })
      .addCase(deleteSensorThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(toggleSensorEnabledThunk.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(toggleSensorEnabledThunk.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.sensor.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) {
          state.sensor[index] = action.payload;
        }
        if (state.selectedSensor?.id === action.payload.id) {
          state.selectedSensor = action.payload;
        }
      })
      .addCase(toggleSensorEnabledThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedSensor, clearReadings, clearError } = sensorSlice.actions;
export const sensorsReducer = sensorSlice.reducer;
