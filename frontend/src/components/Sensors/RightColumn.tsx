'use client';

import { Box, Card, CardContent, Typography, Chip } from '@mui/material';
import type { SensorSchema, Activity, SensorReading } from '@/interfaces';
import { getRelativeTime } from '@/helpers/time';
import { getSeverityStyles } from '@/helpers/styles';
import { getActivityIcon, getIconSmall } from './SensorIcons';
import { InfoListItem } from '@/components/Common';

type Props = {
    sensor: SensorSchema;
    isDeviceOnline: boolean;
};

export const RightColumn = ({ sensor, isDeviceOnline }: Props) => {
    const lastUpdate = sensor.history[sensor.history.length - 1];

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>

            <Card sx={{ height: '35%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                    <Typography variant="h6" mb={1.5}>
                        Recent Activity
                    </Typography>
                    {!isDeviceOnline && (
                        <Typography variant="caption" color="text.secondary" mb={1}>
                            Device is offline. Activity shown until last connection.
                        </Typography>
                    )}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        {sensor.recentActivity.slice(0, 3).map((activity: Activity) => {
                            const severityStyles = getSeverityStyles(activity.severity);
                            return (
                                <Box
                                    key={activity.id}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1.5,
                                        p: 1.5,
                                        backgroundColor: '#F9FAFB',
                                        borderRadius: 2,
                                        border: '1px solid #E5E7EB',
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            backgroundColor: '#F3F4F6',
                                            transform: 'translateX(-4px)',
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: 2,
                                            backgroundColor: activity.color,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        }}
                                    >
                                        {getActivityIcon(activity.type)}
                                    </Box>
                                    <Box flex={1}>
                                        <Typography variant="body2" fontWeight={600}>
                                            {activity.title}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {getRelativeTime(activity.timestamp)}
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={severityStyles.label}
                                        size="small"
                                        sx={{
                                            backgroundColor: severityStyles.backgroundColor,
                                            color: severityStyles.color,
                                            fontWeight: 700,
                                            fontSize: 10,
                                        }}
                                    />
                                </Box>
                            );
                        })}
                    </Box>
                </CardContent>
            </Card>

            <Card sx={{ height: '38%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                    <Typography variant="h6" mb={1.5}>
                        Recent Readings
                    </Typography>
                    {!isDeviceOnline && lastUpdate && (
                        <Typography variant="caption" color="text.secondary" mb={1}>
                            Last reading at {new Date(lastUpdate.timestamp).toLocaleString()}.
                        </Typography>
                    )}
                    <Box className="readings-list">
                        {sensor.history
                            .slice(-6)
                            .reverse()
                            .map((reading: SensorReading, index: number) => (
                                <Box key={index} className="reading-item">
                                    <Box>
                                        <Typography variant="body2" fontWeight={600}>
                                            {reading.value} {sensor.unit}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {new Date(reading.timestamp).toLocaleString()}
                                        </Typography>
                                    </Box>
                                    <Box
                                        className="reading-icon"
                                        sx={{ backgroundColor: sensor.color }}
                                    >
                                        {getIconSmall(sensor.icon)}
                                    </Box>
                                </Box>
                            ))}
                    </Box>
                </CardContent>
            </Card>

            <Card sx={{ height: '27%' }}>
                <CardContent sx={{ p: 2 }}>
                    <Typography variant="h6" mb={1.5}>
                        Sensor Information
                    </Typography>
                    <Box className="info-list">
                        <InfoListItem label="Sensor ID" value={sensor.id} />
                        <InfoListItem label="Type" value={sensor.type} capitalize />
                        <InfoListItem
                            label="Status"
                            value={
                                <Chip
                                    label={isDeviceOnline ? sensor.status : 'offline'}
                                    size="small"
                                    className={`status-chip-${isDeviceOnline ? sensor.status : 'offline'}`}
                                />
                            }
                        />
                        <InfoListItem
                            label="Last Update"
                            value={lastUpdate ? new Date(lastUpdate.timestamp).toLocaleString() : 'N/A'}
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};
