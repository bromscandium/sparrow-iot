import { Box, Card, CardContent, Typography } from '@mui/material';
import type { SensorReading } from '@/interfaces';

interface RecentReadingsProps {
    readings: SensorReading[];
    unit: string;
    isDeviceOnline: boolean;
}

export const RecentReadings = ({ readings, unit, isDeviceOnline }: RecentReadingsProps) => {
    const lastUpdate = readings.length > 0 ? readings[readings.length - 1] : null;

    return (
        <Card sx={{ height: '50%', display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                <Typography variant="h6" mb={1.5}>Recent Readings</Typography>
                {!isDeviceOnline && lastUpdate && (
                    <Typography variant="caption" color="text.secondary" mb={1}>
                        Last reading at {new Date(lastUpdate.timestamp).toLocaleString()}.
                    </Typography>
                )}
                {readings.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                        No readings available.
                    </Typography>
                ) : (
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
                                </Box>
                            ))}
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};
