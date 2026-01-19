import { Box, Card, CardContent, Typography } from '@mui/material';
import type { SensorReading } from '@/interfaces';
import { getSensorIconSmall } from '@/constants';

interface RecentReadingsProps {
    readings: SensorReading[];
    unit: string;
    icon: string;
    color: string;
    isDeviceOnline: boolean;
}

export const RecentReadings = ({ readings, unit, icon, color, isDeviceOnline }: RecentReadingsProps) => {
    const lastUpdate = readings[readings.length - 1];

    return (
        <Card sx={{ height: '38%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                <Typography variant="h6" mb={1.5}>Recent Readings</Typography>
                {!isDeviceOnline && lastUpdate && (
                    <Typography variant="caption" color="text.secondary" mb={1}>
                        Last reading at {new Date(lastUpdate.timestamp).toLocaleString()}.
                    </Typography>
                )}
                <Box className="readings-list">
                    {readings
                        .slice(-6)
                        .reverse()
                        .map((reading, index) => (
                            <Box key={index} className="reading-item">
                                <Box>
                                    <Typography variant="body2" fontWeight={600}>
                                        {reading.value} {unit}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {new Date(reading.timestamp).toLocaleString()}
                                    </Typography>
                                </Box>
                                <Box className="reading-icon" sx={{ backgroundColor: color }}>
                                    {getSensorIconSmall(icon)}
                                </Box>
                            </Box>
                        ))}
                </Box>
            </CardContent>
        </Card>
    );
};
