import { Box, Card, CardContent, Typography, Chip } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { LabelValue } from '@/components/ui';
import { getSensorStatusColor, statusColors } from '@/constants';

interface SensorInformationProps {
    sensor: SensorRead;
    isDeviceOnline: boolean;
}

export const SensorInformation = ({ sensor, isDeviceOnline }: SensorInformationProps) => {
    const status = isDeviceOnline ? sensor.status : 'offline';
    const chipColor = isDeviceOnline ? getSensorStatusColor(sensor.status).color : statusColors.offline.color;

    return (
        <Card sx={{ height: '50%' }}>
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
                                sx={{
                                    bgcolor: chipColor,
                                    color: '#FFFFFF',
                                    textTransform: 'uppercase',
                                    fontWeight: 600,
                                }}
                            />
                        }
                    />
                    <LabelValue
                        variant="info"
                        label="Last Update"
                        value={sensor.last_updated ? new Date(sensor.last_updated).toLocaleString() : 'N/A'}
                    />
                </Box>
            </CardContent>
        </Card>
    );
};
