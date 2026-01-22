'use client';

import { memo, useMemo } from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartTooltip } from '@/components';
import type { SensorReading } from '@/interfaces';

interface ChartDataPoint {
    value: number;
    hour: string;
    timestamp: number;
}

interface SensorAreaChartProps {
    history: SensorReading[];
    color: string;
    sensorId: number | string;
}

export const SensorAreaChart = memo(({ history, color, sensorId }: SensorAreaChartProps) => {
    const chartData = useMemo((): ChartDataPoint[] => {
        const now = new Date();
        return history.slice(-24).map((reading, index) => {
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
    }, [history]);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                <defs>
                    <linearGradient id={`gradient-${sensorId}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                </defs>
                <XAxis dataKey="timestamp" hide />
                <YAxis hide />
                <Tooltip
                    content={<ChartTooltip />}
                    cursor={{
                        stroke: color,
                        strokeWidth: 1,
                        strokeDasharray: '3 3',
                    }}
                    position={{ y: -60 }}
                    allowEscapeViewBox={{ x: false, y: true }}
                />
                <Area
                    type="monotone"
                    dataKey="value"
                    stroke={color}
                    strokeWidth={2.5}
                    fill={`url(#gradient-${sensorId})`}
                    isAnimationActive={false}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
});

SensorAreaChart.displayName = 'SensorAreaChart';
