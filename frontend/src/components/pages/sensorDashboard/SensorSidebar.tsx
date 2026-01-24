import { Box } from '@mui/material';
import type { SensorRead, SensorReading } from '@/interfaces';
import { RecentReadings } from './RecentReadings';
import { SensorInformation } from './SensorInformation';

interface SensorSidebarProps {
    sensor: SensorRead;
    readings: SensorReading[];
    isDeviceOnline: boolean;
}

export const SensorSidebar = ({ sensor, readings, isDeviceOnline }: SensorSidebarProps) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
        <RecentReadings
            readings={readings}
            unit={sensor.unit}
            isDeviceOnline={isDeviceOnline}
        />
        <SensorInformation sensor={sensor} isDeviceOnline={isDeviceOnline} />
    </Box>
);
