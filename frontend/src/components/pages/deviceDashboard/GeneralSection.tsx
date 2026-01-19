import { Box, Card, Typography, Chip } from '@mui/material';
import type { SensorSchema } from '@/interfaces';
import { getDeviceStatusMessage } from '@/helpers';

interface GeneralSectionProps {
    sensors: SensorSchema[];
    isConnected: boolean;
}

export const GeneralSection = ({ sensors, isConnected }: GeneralSectionProps)=> {
    const status = getDeviceStatusMessage(isConnected, sensors);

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
                    color={isConnected ? 'success' : 'error'}
                    sx={{
                        height: 32,
                        fontSize: 14,
                        fontWeight: 600,
                        '& .MuiChip-icon': {
                            fontSize: 18,
                        }
                    }}
                />
            </Box>
        </Card>
    );
};
