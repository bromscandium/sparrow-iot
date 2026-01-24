'use client';

import { useEffect } from 'react';
import { Box, Container, Typography, CircularProgress } from '@mui/material';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { DeviceSettings } from '@/components/pages/deviceSettings/DeviceSettings';
import { ErrorScreen } from '@/components/common/screens/ErrorScreen';
import { fetchDeviceByIdThunk } from '@/libs/redux/slices/devices';
import { AppDispatch, RootState } from '@/libs/redux/store';

export default function DeviceSettingsPage() {
  const params = useParams();
  const deviceId = Number(params.deviceId);
  const dispatch = useDispatch<AppDispatch>();

  const { selectedDevice: device, loading, error } = useSelector((state: RootState) => state.devices);

  useEffect(() => {
    if (deviceId) {
      dispatch(fetchDeviceByIdThunk(deviceId));
    }
  }, [dispatch, deviceId]);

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
        description="We couldn't load settings for this device. Please check the link or try again."
      />
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight={700} mb={1}>
          {device.name} settings
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Configure how this device behaves and sends alerts.
        </Typography>

        <DeviceSettings device={device} />
      </Container>
    </Box>
  );
}
