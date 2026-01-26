import { Box, Card, CardContent, Typography } from '@mui/material';
import type { SensorReading } from '@/interfaces';

interface RecentReadingsProps {
    readings: SensorReading[];
    unit: string;
    statusColor?: string;
}

export const RecentReadings = ({ readings, unit, statusColor = '#10B981' }: RecentReadingsProps) => {
    return (
        <Card
            className="no-hover"
            sx={{
                height: '100%',
                maxHeight: 'calc(100vh - 240px)',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid #E5E7EB',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
            }}
        >
            <CardContent sx={{ flex: 1, overflow: 'auto', p: 2.5 }}>
                <Typography variant="h6" mb={2}>Recent Readings</Typography>
                {readings.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                        No readings available.
                    </Typography>
                ) : (
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1.5,
                            '@keyframes slideIn': {
                                from: {
                                    opacity: 0,
                                    transform: 'translateY(-10px)',
                                },
                                to: {
                                    opacity: 1,
                                    transform: 'translateY(0)',
                                },
                            },
                        }}
                    >
                        {[...readings]
                            .reverse()
                            .map((reading, index) => (
                                <Box
                                    key={reading.timestamp}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        p: 2,
                                        borderRadius: 2,
                                        backgroundColor: '#F9FAFB',
                                        transition: 'all 0.2s ease',
                                        animation: index === 0 ? 'slideIn 0.3s ease-out' : 'none',
                                        '&:hover': {
                                            backgroundColor: `${statusColor}08`,
                                        },
                                    }}
                                >
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="body2" fontWeight={600} color="text.primary">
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
