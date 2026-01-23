import { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { wsService, WebSocketMessage, SensorUpdateMessage, AlertMessage } from '@/libs/websockets';
import { updateSensorValue } from '@/libs/redux/slices/sensors';
import { updateDeviceSensorValue } from '@/libs/redux/slices/devices';
import { useToast } from '@/providers';

export const useWebSocket = () => {
  const dispatch = useDispatch();
  const { showAlert } = useToast();

  const handleMessage = useCallback(
    (message: WebSocketMessage) => {
      console.log('[WS] Received:', message);
      switch (message.type) {
        case 'sensor_update': {
          const { device, sensor, value } = message as SensorUpdateMessage;
          console.log('[WS] Dispatching sensor update:', { device, sensor, value });
          dispatch(updateSensorValue({ deviceId: device, sensorName: sensor, value }));
          dispatch(updateDeviceSensorValue({ deviceId: device, sensorName: sensor, value }));
          break;
        }
        case 'alert': {
          const alert = message as AlertMessage;
          console.log('[WS] Alert received:', alert);
          showAlert(alert.message);
          break;
        }
        case 'snapshot':
          console.log('[WS] Snapshot received');
          break;
        case 'pong':
          break;
      }
    },
    [dispatch, showAlert]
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
