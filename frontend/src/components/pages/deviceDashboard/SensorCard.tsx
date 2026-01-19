'use client';

import { memo } from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import type { SensorSchema } from '@/interfaces';
import { ChartErrorBoundary, SensorAreaChart } from '@/components/common';

interface SensorCardProps {
    sensor: SensorSchema;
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
        minHeight: 240,
        borderRadius: 3,
        overflow: 'hidden',
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box mb={3} display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight={600} color="text.primary">
            {sensor.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {statusLabel}
          </Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="h3" fontWeight="bold" color="text.primary" sx={{ lineHeight: 1 }}>
            {showValue ? sensor.currentValue : '—'}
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

        <Typography
          variant="caption"
          color="text.secondary"
          mb={1}
          sx={{ fontSize: 11, fontWeight: 500 }}
        >
          Last 24 hours
        </Typography>

        <Box sx={{ height: 80, width: 'calc(100% + 24px)', mt: 'auto', ml: -1.5 }}>
          <ChartErrorBoundary>
            <SensorAreaChart
              history={sensor.history}
              color={sensor.color}
              sensorId={sensor.id}
            />
          </ChartErrorBoundary>
        </Box>
      </CardContent>
    </Card>
  );
});
