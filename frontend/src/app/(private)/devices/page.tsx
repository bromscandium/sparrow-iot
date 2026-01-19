'use client';

import { Box, Container, Typography, Grid } from '@mui/material';
import { mockDevices } from '@/mocks/mockDevices';
import { DeviceCard } from '@/components/pages/devices/DeviceCard';

export default function DevicesPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Devices
        </Typography>
        <Grid container spacing={3}>
          {mockDevices.map((device) => (
            <Grid key={device.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <DeviceCard device={device} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
