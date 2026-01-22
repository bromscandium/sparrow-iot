'use client';

import { useEffect } from 'react';
import { Box, Container, Typography, Grid, CircularProgress, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { DeviceCard } from '@/components/pages/devices/DeviceCard';
import { fetchDevicesThunk } from '@/libs/redux/slices/devices';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { useWebSocket } from '@/hooks';

export default function DevicesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { devices, loading, error } = useSelector((state: RootState) => state.devices);

  useWebSocket();

  useEffect(() => {
    dispatch(fetchDevicesThunk());
  }, [dispatch]);

  if (loading && devices.length === 0) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Devices
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {devices.length === 0 && !loading ? (
          <Alert severity="info">No devices found. Add your first device to get started.</Alert>
        ) : (
          <Grid container spacing={3}>
            {devices.map((device) => (
              <Grid key={device.id} size={{ xs: 12, md: 6, lg: 4 }}>
                <DeviceCard device={device} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}
