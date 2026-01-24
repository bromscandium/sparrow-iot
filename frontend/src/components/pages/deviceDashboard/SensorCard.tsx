'use client';

import { memo } from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import type { SensorRead } from '@/interfaces';

interface SensorCardProps {
    sensor: SensorRead;
    deviceOnline?: boolean;
    onClick?: () => void;
}

export const SensorCard = memo(({ sensor, deviceOnline = true, onClick }: SensorCardProps) => {
    const statusLabel = deviceOnline ? (sensor.enabled ? 'Online' : 'Disabled') : 'Offline';
    const showValue = sensor.enabled && deviceOnline;

  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        opacity: deviceOnline ? (sensor.enabled ? 1 : 0.6) : 0.4,
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
        height: '100%',
        minHeight: 200,
        borderRadius: 3,
        overflow: 'hidden',
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box mb={2} display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight={600} color="text.primary" sx={{ textTransform: 'capitalize' }}>
            {sensor.type}
          </Typography>
          <Chip
            label={statusLabel}
            size="small"
            color={deviceOnline && sensor.enabled ? 'success' : 'default'}
          />
        </Box>

        <Box mb={2}>
          <Typography variant="h3" fontWeight="bold" color="text.primary" sx={{ lineHeight: 1 }}>
            {showValue ? (sensor.current_value ?? '—') : '—'}
            <Typography
              component="span"
              variant="h6"
              color="text.secondary"
              ml={1}
              sx={{ fontSize: '0.5em' }}
            >
              {showValue ? sensor.unit : '—'}
            </Typography>
          </Typography>
        </Box>

        <Box mt="auto">
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
            {sensor.type} sensor
          </Typography>
          {sensor.last_updated && (
            <Typography variant="caption" color="text.secondary" display="block">
              Updated: {new Date(sensor.last_updated).toLocaleString()}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
});
