import { Box, Typography, Chip, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import type { SensorRead, SensorReading } from '@/interfaces';

interface SensorHeaderProps {
    sensor: SensorRead;
    isDeviceOnline: boolean;
    lastReading?: SensorReading | null;
    onBack: () => void;
}

export const SensorHeader = ({ sensor, isDeviceOnline, lastReading, onBack }: SensorHeaderProps) => {
    const chipLabel = isDeviceOnline ? sensor.status : 'offline';
    const chipClass = `status-chip-${isDeviceOnline ? sensor.status : 'offline'}`;

    return (
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
            <Box display="flex" alignItems="center" gap={2}>
                <IconButton onClick={onBack} className="back-button">
                    <ArrowBackIcon />
                </IconButton>
                <Box>
                    <Typography variant="h4">{sensor.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Sensor ID: {sensor.id}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {isDeviceOnline
                            ? 'Device online'
                            : 'Device is offline. Showing last available data.'}
                        {lastReading && (
                            <> · Last reading: {new Date(lastReading.timestamp).toLocaleString()}</>
                        )}
                    </Typography>
                </Box>
            </Box>
            <Chip
                label={chipLabel}
                className={chipClass}
                sx={{ fontSize: 14, height: 32, fontWeight: 700, textTransform: 'uppercase' }}
            />
        </Box>
    );
};
