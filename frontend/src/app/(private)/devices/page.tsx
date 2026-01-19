'use client';

import { Box, Container, Typography, Grid } from '@mui/material';
import { mockDevices } from '@/mocks/mockDevices';
import { useRouter } from 'next/navigation';

export default function DevicesPage() {
  const router = useRouter();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Devices
        </Typography>
        <Grid container spacing={3}>
          {mockDevices.map((device) => (
            <Grid key={device.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <Box
                onClick={() => router.push(`/devices/${device.id}`)}
                sx={{
                  p: 3,
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.2s',
                  '&:hover': {
                    boxShadow: 2,
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                <Typography variant="h6" fontWeight="bold">
                  {device.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {device.location}
                </Typography>
                <Typography
                  variant="caption"
                  color={device.isOnline ? 'success.main' : 'error.main'}
                  fontWeight="bold"
                >
                  {device.isOnline ? 'Online' : 'Offline'}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
