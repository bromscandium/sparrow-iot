'use client';

import { memo, useMemo } from 'react';
import { Card, CardContent, Typography, Box, Chip, Stack } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { getSensorStatusColor, statusColors } from '@/constants';
import { getSensorIcon } from '@/helpers';
import { useAnimatedNumber } from '@/hooks';
import { MiniSparkline } from '@/components/common/chart/MiniSparkline';

interface SensorCardProps {
    sensor: SensorRead;
    deviceOnline?: boolean;
    onClick?: () => void;
    recentValues?: number[];
}

export const SensorCard = memo(({ sensor, deviceOnline = true, onClick, recentValues = [] }: SensorCardProps) => {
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

    const sensorIcon = useMemo(() => {
        if (!isActive) return null;
        return getSensorIcon(sensor.name, sensor.current_value, sensor.status, colors.color);
    }, [isActive, sensor.name, sensor.current_value, sensor.status, colors.color]);

    // Animated number with decimals based on value
    const decimals = useMemo(() => {
        const val = sensor.current_value;
        if (val === null || val === undefined) return 1;
        return val < 100 ? 1 : 0;
    }, [sensor.current_value]);

    const animatedValue = useAnimatedNumber(sensor.current_value, { decimals });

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
                '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.6 },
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
                        {sensorIcon && (
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    animation: sensor.status === 'critical' ? 'pulse 1s infinite' : 'none',
                                }}
                            >
                                {sensorIcon.icon}
                            </Box>
                        )}
                    </Stack>
                    <Chip
                        label={statusLabel}
                        size="small"
                        sx={{
                            textTransform: 'capitalize',
                            transition: 'all 0.3s ease',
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
                            transition: 'color 0.3s ease',
                        }}
                    >
                        {sensor.current_value !== null && sensor.current_value !== undefined
                            ? animatedValue
                            : '—'}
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

                <Box flex={1} my={2} display="flex" alignItems="center">
                    <MiniSparkline
                        data={recentValues}
                        color={colors.color}
                        height={50}
                        inactive={!isActive}
                        animated={true}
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
