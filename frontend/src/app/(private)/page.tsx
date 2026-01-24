'use client';

import { Box, Typography, Button } from '@mui/material';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { RootState } from '@/libs/redux/store';
import { Routes } from '@/constants';

export default function HomePage() {
  const router = useRouter();
  const { currentUser } = useSelector((state: RootState) => state.user);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        p: 4,
      }}
    >
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Welcome{currentUser?.name ? `, ${currentUser.name}` : ''}!
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Manage your IoT devices and sensors from one place.
      </Typography>
      <Button
        variant="contained"
        size="large"
        onClick={() => router.push(Routes.Devices.href)}
      >
        View all devices
      </Button>
    </Box>
  );
}

