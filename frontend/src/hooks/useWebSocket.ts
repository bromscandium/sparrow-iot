import { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { wsService, WebSocketMessage, SensorUpdateMessage, AlertMessage } from '@/libs/websockets';
import { updateSensorValue } from '@/libs/redux/slices/sensors';
import { updateDeviceSensorValue } from '@/libs/redux/slices/devices';
import { useToast } from '@/providers';

export const useWebSocket = () => {
  const dispatch = useDispatch();
  const { showError } = useToast();

  const handleMessage = useCallback(
    (message: WebSocketMessage) => {
      switch (message.type) {
        case 'sensor_update': {
          const { device, sensor, value, status } = message as SensorUpdateMessage;
          dispatch(updateSensorValue({ deviceId: device, sensorName: sensor, value, status }));
          dispatch(updateDeviceSensorValue({ deviceId: device, sensorName: sensor, value, status }));
          break;
        }
        case 'alert': {
          const alert = message as AlertMessage;
          showError(alert.message, 'Alert');
          break;
        }
        case 'snapshot':
        case 'pong':
          break;
      }
    },
    [dispatch, showError]
  );

  useEffect(() => {
    wsService.connect();
    const unsubscribe = wsService.subscribe(handleMessage);
    return () => unsubscribe();
  }, [handleMessage]);

  const connect = useCallback(() => wsService.connect(), []);
  const disconnect = useCallback(() => wsService.disconnect(), []);

  return { connect, disconnect, isConnected: wsService.isConnected() };
};
