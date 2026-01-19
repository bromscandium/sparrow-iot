import { Box, Card, CardContent, Typography, Chip } from '@mui/material';
import type { Activity } from '@/interfaces';
import { getRelativeTime, getSeverityStyles } from '@/helpers';
import { getActivityIcon } from '@/constants';

interface RecentActivityProps {
    activities: Activity[];
    isDeviceOnline: boolean;
}

export const RecentActivity = ({ activities, isDeviceOnline }: RecentActivityProps) => (
    <Card sx={{ height: '35%', display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flex: 1, overflow: 'auto', p: 2 }}>
            <Typography variant="h6" mb={1.5}>Recent Activity</Typography>
            {!isDeviceOnline && (
                <Typography variant="caption" color="text.secondary" mb={1}>
                    Device is offline. Activity shown until last connection.
                </Typography>
            )}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {activities.slice(0, 3).map((activity) => {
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
);
