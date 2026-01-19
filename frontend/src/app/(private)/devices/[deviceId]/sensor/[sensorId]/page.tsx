'use client';

import { useState, useMemo } from 'react';
import { Box } from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import { mockDevices } from '@/mocks/mockDevices';
import { mockSensors } from '@/mocks/mockSensors';
import { SensorHeader } from '@/components/pages/sensorDashboard/SensorHeader';
import { SensorChart } from '@/components/pages/sensorDashboard/SensorChart';
import { SensorSidebar } from '@/components/pages/sensorDashboard/SensorSidebar';
import { ErrorScreen } from '@/components/common/screens/ErrorScreen';
import {
    filterChartData,
    calculateChartStats,
    calculateHoveredPoint,
    type TimeRange,
    type HoveredPointData,
} from '@/helpers';

export default function SensorPage() {
    const router = useRouter();
    const params = useParams();
    const deviceId = params.deviceId as string;
    const sensorId = params.sensorId as string;

    const [timeRange, setTimeRange] = useState<TimeRange>('day');
    const [hoveredPoint, setHoveredPoint] = useState<HoveredPointData | null>(null);

    const device = mockDevices.find((d) => d.id === deviceId);
    const sensor = mockSensors.find((s) => s.id === sensorId);

    if (!device || !sensor) {
        return (
            <ErrorScreen
                title="Sensor not found"
                description="We couldn't load this sensor or device. It may not exist or the link is incorrect."
                onRetry={() => router.back()}
            />
        );
    }

    const lastReading = sensor.history[sensor.history.length - 1];
    const chartData = useMemo(() => filterChartData(sensor.history, timeRange), [sensor.history, timeRange]);
    const stats = useMemo(() => calculateChartStats(chartData), [chartData]);

    const handleTimeRangeChange = (_: React.MouseEvent<HTMLElement>, newRange: TimeRange | null) => {
        if (newRange) setTimeRange(newRange);
    };

    const handleChartMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
        setHoveredPoint(calculateHoveredPoint(e, chartData, sensor.minValue, sensor.maxValue, timeRange));
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#F8FAFC',
                overflowX: 'hidden',
            }}
        >
            <Box sx={{ flexShrink: 0, width: '100%', px: { xs: 2, sm: 3 } }}>
                <SensorHeader
                    sensor={sensor}
                    isDeviceOnline={device.isOnline}
                    lastReading={lastReading}
                    onBack={() => router.back()}
                />
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto', width: '100%' }}>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: 2,
                        px: { xs: 2, sm: 2.5, md: 3 },
                        pb: { xs: 2, md: 2.5 },
                        pt: 2,
                    }}
                >
                    <Box sx={{ flex: { xs: 1, md: 2 }, minHeight: { xs: 320, md: 'auto' }, display: 'flex' }}>
                        <SensorChart
                            sensor={sensor}
                            timeRange={timeRange}
                            stats={stats}
                            chartData={chartData}
                            hoveredPoint={hoveredPoint}
                            onTimeRangeChange={handleTimeRangeChange}
                            onChartMouseMove={handleChartMouseMove}
                            onChartMouseLeave={() => setHoveredPoint(null)}
                        />
                    </Box>

                    <Box sx={{ flex: { xs: 1, md: 1 }, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <SensorSidebar sensor={sensor} isDeviceOnline={device.isOnline} />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
