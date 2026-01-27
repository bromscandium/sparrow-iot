import { Box } from '@mui/material';
import type { SensorRead, SensorReading } from '@/interfaces';
import { RecentReadings } from './RecentReadings';
import { getSensorStatusColor } from '@/constants';

interface SensorSidebarProps {
    sensor: SensorRead;
    readings: SensorReading[];
}

export const SensorSidebar = ({ sensor, readings }: SensorSidebarProps) => {
    const statusColor = getSensorStatusColor(sensor.status).color;

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%', flex: 1 }}>
            <RecentReadings
                readings={readings}
                unit={sensor.unit}
                statusColor={statusColor}
            />
        </Box>
    );
};
