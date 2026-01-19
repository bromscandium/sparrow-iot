import { Box, Typography } from '@mui/material';
import type { SensorSchema } from '@/interfaces';
import { sensorIconMap } from '@/constants';
import { StatGrid,  } from '@/components/ui';
import {GridItem} from "@/components/ui/GridMapper";

interface CurrentStatusProps {
    sensor: SensorSchema;
}

export const CurrentStatus = ({ sensor }: CurrentStatusProps) => {
    const statusItems: GridItem[] = [
        { label: 'Sensor Type', value: sensor.type, valueSx: { textTransform: 'capitalize' } },
        { label: 'Unit', value: sensor.unit },
        { label: 'Min Threshold', value: `${sensor.minValue} ${sensor.unit}` },
        { label: 'Max Threshold', value: `${sensor.maxValue} ${sensor.unit}` },
    ];

    return (
        <Box display="flex" gap={3} mb={2}>
            <Box
                sx={{
                    width: 180,
                    height: 180,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${sensor.color} 0%, ${sensor.color}dd 100%)`,
                    boxShadow: `0 20px 40px ${sensor.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    border: '8px solid rgba(255, 255, 255, 0.2)',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    {sensorIconMap[sensor.icon]}
                    <Typography variant="h2" className="sensor-value">
                        {sensor.currentValue}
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
