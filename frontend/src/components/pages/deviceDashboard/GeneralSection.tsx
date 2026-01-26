import { Box, Card, Typography, Chip } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { getDeviceStatusMessage } from '@/helpers';
import { statusColors } from '@/constants';

interface GeneralSectionProps {
    deviceName: string;
    sensors: SensorRead[];
    isConnected: boolean;
}

export const GeneralSection = ({ deviceName, sensors, isConnected }: GeneralSectionProps)=> {
    const status = getDeviceStatusMessage(isConnected, sensors, deviceName);

    const chipStyles = isConnected
        ? { bgcolor: status.color, color: '#FFFFFF' }
        : { bgcolor: statusColors.inactive.color, color: '#FFFFFF' };

    return (
        <Card
            sx={{
                background: `linear-gradient(135deg, ${status.bgColor} 0%, ${status.bgColor}99 100%)`,
                border: `2px solid ${status.color}30`,
                mb: 3,
            }}
        >
            <Box p={3} display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                    <Typography variant="h4" fontWeight="bold" color={status.color} mb={0.5}>
                        {status.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {status.subtitle}
                    </Typography>
                </Box>
                <Chip
                    label={isConnected ? 'Online' : 'Offline'}
                    sx={{
                        height: 32,
                        fontSize: 14,
                        fontWeight: 600,
                        ...chipStyles,
                    }}
                />
            </Box>
        </Card>
    );
};
