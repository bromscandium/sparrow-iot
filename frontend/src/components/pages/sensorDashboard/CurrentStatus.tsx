import { Box, Typography } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { StatGrid } from '@/components/ui';
import { GridItem } from "@/components/ui/GridMapper";
import { getSensorStatusColor } from '@/constants';

interface CurrentStatusProps {
    sensor: SensorRead;
}

export const CurrentStatus = ({ sensor }: CurrentStatusProps) => {
    const { color: statusColor, bg: statusBg } = getSensorStatusColor(sensor.status);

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
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                    <Typography
                        sx={{
                            fontSize: 42,
                            fontWeight: 800,
                            color: '#FFFFFF',
                            lineHeight: 1,
                            textShadow: '0 2px 12px rgba(0, 0, 0, 0.2)',
                        }}
                    >
                        {sensor.type === 'humidity' && sensor.current_value != null
                            ? Math.round(sensor.current_value)
                            : sensor.current_value ?? '--'}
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
