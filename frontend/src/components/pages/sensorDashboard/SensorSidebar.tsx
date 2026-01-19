import { Box } from '@mui/material';
import type { SensorSchema } from '@/interfaces';
import { RecentActivity } from './RecentActivity';
import { RecentReadings } from './RecentReadings';
import { SensorInformation } from './SensorInformation';

interface SensorSidebarProps {
    sensor: SensorSchema;
    isDeviceOnline: boolean;
}

export const SensorSidebar = ({ sensor, isDeviceOnline }: SensorSidebarProps) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
        <RecentActivity activities={sensor.recentActivity} isDeviceOnline={isDeviceOnline} />
        <RecentReadings
            readings={sensor.history}
            unit={sensor.unit}
            icon={sensor.icon}
            color={sensor.color}
            isDeviceOnline={isDeviceOnline}
        />
        <SensorInformation sensor={sensor} isDeviceOnline={isDeviceOnline} />
    </Box>
);
