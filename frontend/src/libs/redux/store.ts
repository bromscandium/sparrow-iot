import { combineReducers, configureStore, Reducer, UnknownAction } from '@reduxjs/toolkit';
import { authReducer } from './slices/auth';
import { userReducer } from './slices/users';
import { devicesReducer } from './slices/devices';
import { sensorsReducer } from './slices/sensors';
import { notificationsReducer } from './slices/notifications';

const appReducer = combineReducers({
  auth: authReducer,
  user: userReducer,
  devices: devicesReducer,
  sensors: sensorsReducer,
  notifications: notificationsReducer,
});

type AppState = ReturnType<typeof appReducer>;

const rootReducer: Reducer<AppState, UnknownAction> = (
  state: AppState | undefined,
  action: UnknownAction
) => {
  if (action.type === 'RESET') {
    state = undefined;
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
