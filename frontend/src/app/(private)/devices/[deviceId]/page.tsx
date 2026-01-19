'use client';

import { Box, Container, Grid, Typography } from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import { mockDevices } from '@/mocks/mockDevices';
import { SensorCard, GeneralSection, ErrorScreen, ErrorBoundary } from '@/components';
import { Routes } from '@/constants';

export default function DeviceDashboardPage() {
  const router = useRouter();
  const params = useParams();
  const deviceId = params.deviceId as string;

  const device = mockDevices.find((d) => d.id === deviceId);

  if (!device) {
    return (
      <ErrorScreen
        title="Device not found"
        description="We couldn't find this device. It may have been removed or the ID is incorrect."
        onRetry={() => router.push(Routes.Devices.href)}
      />
    );
  }

  const handleSensorClick = (sensorId: string) => {
    router.push(`${Routes.Devices.href}/${device.id}/sensor/${sensorId}`);
  };

  return (
    <ErrorBoundary>
      <Box sx={{minHeight: '100vh', bgcolor: 'background.default', p: 4}}>
        <Container maxWidth="xl">
          <GeneralSection sensors={device.sensorList} isConnected={device.isOnline}/>

          <Box mb={3}>
            <Typography variant="h5" fontWeight="bold" mb={3}>
              Sensors
            </Typography>
            <Grid container spacing={3}>
              {device.sensorList.map((sensor) => (
                <Grid key={sensor.id} size={{xs: 12, md: 6}}>
                  <SensorCard
                    sensor={sensor}
                    deviceOnline={device.isOnline}
                    onClick={() => handleSensorClick(sensor.id)}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>
    </ErrorBoundary>
  );
}
