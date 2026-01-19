import { Box, Card, CardContent, Typography, Chip } from '@mui/material';
import type { SensorSchema } from '@/interfaces';
import { LabelValue } from '@/components/ui';

interface SensorInformationProps {
    sensor: SensorSchema;
    isDeviceOnline: boolean;
}

export const SensorInformation = ({ sensor, isDeviceOnline }: SensorInformationProps) => {
    const lastUpdate = sensor.history[sensor.history.length - 1];
    const status = isDeviceOnline ? sensor.status : 'offline';

    return (
        <Card sx={{ height: '27%' }}>
            <CardContent sx={{ p: 2 }}>
                <Typography variant="h6" mb={1.5}>Sensor Information</Typography>
                <Box className="info-list">
                    <LabelValue variant="info" label="Sensor ID" value={sensor.id} />
                    <LabelValue variant="info" label="Type" value={sensor.type} capitalize />
                    <LabelValue
                        variant="info"
                        label="Status"
                        value={
                            <Chip
                                label={status}
                                size="small"
                                className={`status-chip-${status}`}
                            />
                        }
                    />
                    <LabelValue
                        variant="info"
                        label="Last Update"
                        value={lastUpdate ? new Date(lastUpdate.timestamp).toLocaleString() : 'N/A'}
                    />
                </Box>
            </CardContent>
        </Card>
    );
};
