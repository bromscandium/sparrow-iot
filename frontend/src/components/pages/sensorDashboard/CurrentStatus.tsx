import { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { StatGrid } from '@/components/ui';
import { GridItem } from "@/components/ui/GridMapper";
import { getSensorStatusColor } from '@/constants';
import { getSensorIcon } from '@/helpers';
import { useAnimatedNumber } from '@/hooks';

interface CurrentStatusProps {
    sensor: SensorRead;
}

export const CurrentStatus = ({ sensor }: CurrentStatusProps) => {
    const { color: statusColor, bg: statusBg } = getSensorStatusColor(sensor.status);

    const sensorIcon = useMemo(() => {
        return getSensorIcon(sensor.name, sensor.current_value, sensor.status, { fontSize: 28 });
    }, [sensor.name, sensor.current_value, sensor.status]);

    // Animated value
    const decimals = useMemo(() => {
        const val = sensor.current_value;
        if (val === null || val === undefined) return 1;
        return val < 100 ? 1 : 0;
    }, [sensor.current_value]);

    const animatedValue = useAnimatedNumber(sensor.current_value, { decimals, duration: 600 });

    const statusItems: GridItem[] = [
        { label: 'Sensor Type', value: sensor.type, valueSx: { textTransform: 'capitalize' } },
        { label: 'Unit', value: sensor.unit },
        {
            label: 'Status',
            value: sensor.status,
            valueSx: {
                textTransform: 'capitalize',
                color: statusColor,
                fontWeight: 700,
            },
        },
        { label: 'Last Updated', value: sensor.last_updated ? new Date(sensor.last_updated).toLocaleString() : 'N/A' },
    ];

    return (
        <Box display="flex" gap={3} mb={2}>
            <Box
                sx={{
                    width: 180,
                    height: 180,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${statusColor} 0%, ${statusColor}dd 100%)`,
                    boxShadow: `0 20px 40px ${statusColor}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '8px solid rgba(255, 255, 255, 0.2)',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    '@keyframes pulse': {
                        '0%, 100%': { boxShadow: `0 20px 40px ${statusColor}40` },
                        '50%': { boxShadow: `0 25px 50px ${statusColor}60` },
                    },
                    animation: sensor.status === 'critical' ? 'pulse 2s infinite' : 'none',
                }}
            >
                {/* Icon in corner */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        bgcolor: 'rgba(255,255,255,0.2)',
                        borderRadius: '50%',
                        p: 0.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Box sx={{ '& svg': { color: '#FFFFFF !important' } }}>
                        {sensorIcon.icon}
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                    <Typography
                        sx={{
                            fontSize: 42,
                            fontWeight: 800,
                            color: '#FFFFFF',
                            lineHeight: 1,
                            textShadow: '0 2px 12px rgba(0, 0, 0, 0.2)',
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {sensor.current_value !== null && sensor.current_value !== undefined
                            ? animatedValue
                            : '--'}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#FFFFFF', opacity: 0.9, fontWeight: 600 }}>
                        {sensor.unit}
                    </Typography>
                </Box>
            </Box>

            <Box
                flex={1}
                sx={{
                    '& .stat-card': {
                        p: 1.5,
                        borderRadius: 2,
                        backgroundColor: '#F9FAFB',
                        border: '1px solid #E5E7EB',
                        transition: 'all 0.2s ease',
                    },
                }}
            >
                <Typography variant="h6" mb={1.5}>Current Status</Typography>
                <StatGrid items={statusItems} columns={2} />
            </Box>
        </Box>
    );
};
