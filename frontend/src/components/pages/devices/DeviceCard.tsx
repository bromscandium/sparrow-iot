'use client';

import { Box, Typography, Chip } from '@mui/material';
import { useRouter } from 'next/navigation';
import { DeviceSchema } from '@/interfaces';
import { Routes } from '@/constants';

interface DeviceCardProps {
  device: DeviceSchema;
}

export const DeviceCard = ({ device }: DeviceCardProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`${Routes.Devices.href}/${device.id}`);
  };

  return (
    <Box
      onClick={handleClick}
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
      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1}>
        <Typography variant="h6" fontWeight="bold">
          {device.name}
        </Typography>
        <Chip
          label={device.isOnline ? 'Online' : 'Offline'}
          size="small"
          color={device.isOnline ? 'success' : 'error'}
        />
      </Box>
      <Typography variant="body2" color="text.secondary">
        {device.location}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {device.sensorList.length} sensor{device.sensorList.length !== 1 ? 's' : ''}
      </Typography>
    </Box>
  );
};
