'use client';

import { Card, CardContent, Typography, Box } from '@mui/material';
import { Sensor } from '@/data/mockSensors';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface SensorCardProps {
    sensor: Sensor;
    deviceOnline?: boolean;
    onClick?: () => void;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const value = payload[0].value;
        const hour = payload[0].payload.hour;

        return (
            <Box
                sx={{
                    bgcolor: 'rgba(0, 0, 0, 0.9)',
                    color: 'white',
                    p: 1.5,
                    borderRadius: 2,
                    fontSize: 12,
                    boxShadow: 3,
                    minWidth: 80,
                    textAlign: 'center',
                }}
            >
                <Typography variant="body2" fontWeight="bold" mb={0.5}>
                    {value.toFixed(1)}
                </Typography>
                <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
                    {hour}
                </Typography>
            </Box>
        );
    }
    return null;
};

export default function SensorCard({ sensor, deviceOnline = true, onClick }: SensorCardProps) {
    const now = new Date();
    const chartData = sensor.history.slice(-24).map((reading, index) => {
        const hour = new Date(now.getTime() - (24 - index) * 60 * 60 * 1000);
        const hourStr = hour.getHours();
        const period = hourStr < 12 ? 'AM' : 'PM';
        const displayHour = hourStr === 0 ? 12 : hourStr > 12 ? hourStr - 12 : hourStr;

        return {
            value: reading.value,
            hour: `${displayHour}:00 ${period}`,
            timestamp: hour.getTime(),
        };
    });

    const handleClick = onClick;

    const statusLabel = deviceOnline
        ? sensor.enabled
            ? 'Online'
            : 'Disabled'
        : 'Offline';

    const showValue = sensor.enabled && deviceOnline;

    return (
        <Card
            sx={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                opacity: deviceOnline ? (sensor.enabled ? 1 : 0.6) : 0.4,
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                },
                height: '100%',
                minHeight: 240,
                borderRadius: 3,
                overflow: 'hidden',
            }}
            onClick={handleClick}
        >
            <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box mb={3} display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight={600} color="text.primary">
                        {sensor.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {statusLabel}
                    </Typography>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="h3"
                        fontWeight="bold"
                        color="text.primary"
                        sx={{ lineHeight: 1 }}
                    >
                        {showValue ? sensor.currentValue : '—'}
                        <Typography
                            component="span"
                            variant="h6"
                            color="text.secondary"
                            ml={1}
                            sx={{ fontSize: '0.5em' }}
                        >
                            {showValue ? sensor.unit : '—'}
                        </Typography>
                    </Typography>
                </Box>

                <Typography
                    variant="caption"
                    color="text.secondary"
                    mb={1}
                    sx={{ fontSize: 11, fontWeight: 500 }}
                >
                    Last 24 hours
                </Typography>

                <Box sx={{ height: 80, width: 'calc(100% + 24px)', mt: 'auto', ml: -1.5 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartData}
                            margin={{ top: 5, right: 0, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id={`gradient-${sensor.id}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={sensor.color} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={sensor.color} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="timestamp" hide />
                            <YAxis hide />
                            <Tooltip
                                content={<CustomTooltip />}
                                cursor={{
                                    stroke: sensor.color,
                                    strokeWidth: 1,
                                    strokeDasharray: '3 3',
                                }}
                                position={{ y: -60 }}
                                allowEscapeViewBox={{ x: false, y: true }}
                            />
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke={sensor.color}
                                strokeWidth={2.5}
                                fill={`url(#gradient-${sensor.id})`}
                                isAnimationActive={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </Box>
            </CardContent>
        </Card>
    );
}
