'use client';

import { useEffect, useCallback, useMemo } from 'react';
import { Box, Container, Grid, Typography, CircularProgress, Alert } from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { SensorCard, GeneralSection, ErrorScreen, ErrorBoundary } from '@/components';
import { Routes } from '@/constants';
import { fetchDeviceByIdThunk } from '@/libs/redux/slices/devices';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { useWebSocket } from '@/hooks';

export default function DeviceDashboardPage() {
  const router = useRouter();
  const params = useParams();
  const deviceId = Number(params.deviceId);
  const dispatch = useDispatch<AppDispatch>();

  const { selectedDevice: device, loading, error, recentValues } = useSelector((state: RootState) => state.devices);

  // Helper to get recent values for a sensor
  const getRecentValues = useCallback((sensorName: string) => {
    return recentValues[`${deviceId}-${sensorName}`] || [];
  }, [recentValues, deviceId]);

  useWebSocket();

  useEffect(() => {
    if (deviceId) {
      dispatch(fetchDeviceByIdThunk(deviceId));
    }
  }, [dispatch, deviceId]);

  const handleSensorClick = useCallback((sensorId: number) => {
    router.push(`${Routes.Devices.href}/${deviceId}/sensor/${sensorId}`);
  }, [router, deviceId]);

  if (loading && !device) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <ErrorScreen
        title="Error loading device"
        description={error}
        onRetry={() => dispatch(fetchDeviceByIdThunk(deviceId))}
      />
    );
  }

  if (!device) {
    return (
      <ErrorScreen
        title="Device not found"
        description="We couldn't find this device. It may have been removed or the ID is incorrect."
        onRetry={() => router.push(Routes.Home.href)}
      />
    );
  }

  return (
    <ErrorBoundary>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 4 }}>
        <Container maxWidth="xl">
          <GeneralSection deviceName={device.name} sensors={device.sensors} isConnected={device.is_online} />

          <Box mb={3}>
            {device.sensors.length === 0 ? (
              <Alert severity="info">No sensors found for this device.</Alert>
            ) : (
              <Grid container spacing={3}>
                {device.sensors.map((sensor) => (
                  <Grid key={sensor.id} size={{ xs: 12, md: 6 }}>
                    <SensorCard
                      sensor={sensor}
                      deviceOnline={device.is_online}
                      onClick={() => handleSensorClick(sensor.id)}
                      recentValues={getRecentValues(sensor.name)}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        </Container>
      </Box>
    </ErrorBoundary>
  );
}
