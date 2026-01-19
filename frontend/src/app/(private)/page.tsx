'use client';

import { Box, Container, Typography, Paper, Grid, Button } from '@mui/material';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import DevicesIcon from '@mui/icons-material/Devices';
import SensorsIcon from '@mui/icons-material/Sensors';
import { RootState } from '@/libs/redux/store';

export default function HomePage() {
  const router = useRouter();
  const { currentUser } = useSelector((state: RootState) => state.user);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Welcome{currentUser?.name ? `, ${currentUser.name}` : ''}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your IoT devices and sensors from one place.
          </Typography>
        </Paper>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              sx={{
                p: 3,
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => router.push('/devices')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <DevicesIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                <Typography variant="h5" fontWeight="medium">
                  Devices
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                View and manage all your connected IoT devices.
              </Typography>
              <Button sx={{ mt: 2 }} variant="outlined">
                View Devices
              </Button>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              sx={{
                p: 3,
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => router.push('/devices')}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <SensorsIcon sx={{ fontSize: 40, color: 'secondary.main' }} />
                <Typography variant="h5" fontWeight="medium">
                  Sensors
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Monitor sensor data and view real-time readings.
              </Typography>
              <Button sx={{ mt: 2 }} variant="outlined" color="secondary">
                View Sensors
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
