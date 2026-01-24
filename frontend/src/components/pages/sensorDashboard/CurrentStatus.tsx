import { Box, Typography } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { StatGrid } from '@/components/ui';
import { GridItem } from "@/components/ui/GridMapper";

interface CurrentStatusProps {
    sensor: SensorRead;
}

const DEFAULT_COLOR = '#3B82F6';

export const CurrentStatus = ({ sensor }: CurrentStatusProps) => {
    const statusItems: GridItem[] = [
        { label: 'Sensor Type', value: sensor.type, valueSx: { textTransform: 'capitalize' } },
        { label: 'Unit', value: sensor.unit },
        { label: 'Min Threshold', value: sensor.min_value !== null ? `${sensor.min_value} ${sensor.unit}` : 'N/A' },
        { label: 'Max Threshold', value: sensor.max_value !== null ? `${sensor.max_value} ${sensor.unit}` : 'N/A' },
    ];

    return (
        <Box display="flex" gap={3} mb={2}>
            <Box
                sx={{
                    width: 180,
                    height: 180,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${DEFAULT_COLOR} 0%, ${DEFAULT_COLOR}dd 100%)`,
                    boxShadow: `0 20px 40px ${DEFAULT_COLOR}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '8px solid rgba(255, 255, 255, 0.2)',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    <Typography variant="h2" className="sensor-value">
                        {sensor.current_value ?? '--'}
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#FFFFFF', opacity: 0.9 }}>
                        {sensor.unit}
                    </Typography>
                </Box>
            </Box>

            <Box flex={1}>
                <Typography variant="h6" mb={1.5}>Current Status</Typography>
                <StatGrid items={statusItems} columns={2} />
            </Box>
        </Box>
    );
};
