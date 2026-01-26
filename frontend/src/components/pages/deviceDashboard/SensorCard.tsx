'use client';

import { memo, useMemo } from 'react';
import { Card, CardContent, Typography, Box, Chip, Stack } from '@mui/material';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import type { SensorRead } from '@/interfaces';
import { getSensorStatusColor, statusColors } from '@/constants';

interface SensorCardProps {
    sensor: SensorRead;
    deviceOnline?: boolean;
    onClick?: () => void;
}

export const SensorCard = memo(({ sensor, deviceOnline = true, onClick }: SensorCardProps) => {
    const isActive = deviceOnline && sensor.enabled;
    const statusLabel = deviceOnline ? (sensor.enabled ? sensor.status : 'Disabled') : 'Offline';

    const colors = useMemo(() => {
        if (!isActive) {
            return statusColors.inactive;
        }
        return getSensorStatusColor(sensor.status);
    }, [isActive, sensor.status]);

    const chipStyles = useMemo(() => {
        if (!deviceOnline || !sensor.enabled) {
            return {
                bgcolor: statusColors.inactive.color,
                color: '#FFFFFF',
            };
        }
        return {
            bgcolor: colors.color,
            color: '#FFFFFF',
        };
    }, [deviceOnline, sensor.enabled, colors.color]);

    const showCoolingIcon = useMemo(() => {
        const isTemperature = sensor.type.toLowerCase().includes('temperature') ||
                             sensor.name.toLowerCase().includes('temperature');
        return isActive && isTemperature && sensor.status === 'warning';
    }, [isActive, sensor.type, sensor.name, sensor.status]);

    return (
        <Card
            sx={{
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                height: '100%',
                minHeight: 220,
                borderRadius: 3,
                overflow: 'hidden',
                backgroundColor: isActive ? colors.light : statusColors.inactive.light,
                '&:hover': {
                    boxShadow: `0 8px 25px -5px ${colors.color}40`,
                    backgroundColor: isActive ? colors.bg : statusColors.inactive.bg,
                },
            }}
            onClick={onClick}
        >
            <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box mb={1.5} display="flex" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography
                            variant="h6"
                            fontWeight={600}
                            sx={{
                                textTransform: 'capitalize',
                                color: isActive ? 'text.primary' : 'text.disabled',
                            }}
                        >
                            {sensor.name || sensor.type}
                        </Typography>
                        {showCoolingIcon && (
                            <AcUnitIcon sx={{ color: colors.color, fontSize: 20 }} />
                        )}
                    </Stack>
                    <Chip
                        label={statusLabel}
                        size="small"
                        sx={{
                            textTransform: 'capitalize',
                            ...chipStyles,
                        }}
                    />
                </Box>

                <Box mb={1.5}>
                    <Typography
                        variant="h3"
                        fontWeight="bold"
                        sx={{
                            lineHeight: 1,
                            color: isActive ? colors.color : statusColors.inactive.color,
                        }}
                    >
                        {sensor.current_value ?? '—'}
                        <Typography
                            component="span"
                            variant="h6"
                            ml={1}
                            sx={{
                                fontSize: '0.5em',
                                color: isActive ? 'text.secondary' : 'text.disabled',
                            }}
                        >
                            {sensor.unit}
                        </Typography>
                    </Typography>
                </Box>

                <Box flex={1} my={4} display="flex" alignItems="center">
                    <Box
                        sx={{
                            width: '100%',
                            height: 2,
                            bgcolor: colors.color,
                            opacity: isActive ? 0.4 : 0.2,
                            borderRadius: 1,
                        }}
                    />
                </Box>

                <Box mt="auto">
                    <Typography
                        variant="caption"
                        sx={{
                            textTransform: 'capitalize',
                            color: isActive ? 'text.secondary' : 'text.disabled',
                        }}
                    >
                        {sensor.type} sensor
                    </Typography>
                    {sensor.last_updated && (
                        <Typography
                            variant="caption"
                            display="block"
                            sx={{ color: isActive ? 'text.secondary' : 'text.disabled' }}
                        >
                            Updated: {new Date(sensor.last_updated).toLocaleString()}
                        </Typography>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
});

SensorCard.displayName = 'SensorCard';
