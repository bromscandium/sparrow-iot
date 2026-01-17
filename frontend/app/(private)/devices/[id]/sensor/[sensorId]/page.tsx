'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Box } from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import { mockDevices } from '@/data/mockDevices';
import { mockSensors, type SensorReading } from '@/data/mockSensors';
import { SensorHeader } from '@/components/Sensors/SensorHeader';
import { SensorChartBlock, TimeRange } from '@/components/Sensors/SensorChartBlock';
import { RightColumn } from '@/components/Sensors/RightColumn';
import { LoadingScreen } from '@/components/Screens/LoadingScreen';
import { ErrorScreen } from '@/components/Screens/ErrorScreen';

type HoveredPoint = { x: number; y: number; value: number; time: string } | null;

export default function SensorDetailPage() {
    const router = useRouter();
    const params = useParams();

    const [timeRange, setTimeRange] = useState<TimeRange>('day');
    const [hoveredPoint, setHoveredPoint] = useState<HoveredPoint>(null);

    const deviceId = params.id as string;
    const sensorId = params.sensorId as string;

    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [device, setDevice] = useState<(typeof mockDevices)[number] | null>(null);
    const [sensor, setSensor] = useState<(typeof mockSensors)[number] | null>(null);

    useEffect(() => {
        setIsLoading(true);
        setIsError(false);

        const timer = setTimeout(() => {
            const foundDevice = mockDevices.find((d) => d.id === deviceId);
            const foundSensor = mockSensors.find((s) => s.id === sensorId);

            if (!foundDevice || !foundSensor) {
                setIsError(true);
                setDevice(null);
                setSensor(null);
            } else {
                setDevice(foundDevice);
                setSensor(foundSensor);
            }

            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [deviceId, sensorId]);

    const lastReading: SensorReading | undefined =
        sensor ? sensor.history[sensor.history.length - 1] : undefined;

    const sensorStats = useMemo(() => {
        if (!sensor) {
            return { critical: 0, warning: 0, health: '0' };
        }

        const criticalReadings = sensor.history.filter(
            (r) => r.value < sensor.minValue || r.value > sensor.maxValue,
        ).length;

        const range = sensor.maxValue - sensor.minValue;
        const warningThreshold = range * 0.1;

        const warningReadings = sensor.history.filter(
            (r) =>
                (r.value < sensor.minValue + warningThreshold ||
                    r.value > sensor.maxValue - warningThreshold) &&
                r.value >= sensor.minValue &&
                r.value <= sensor.maxValue,
        ).length;

        const normalReadings = sensor.history.filter(
            (r) =>
                r.value >= sensor.minValue + warningThreshold &&
                r.value <= sensor.maxValue - warningThreshold,
        ).length;

        const healthPercentage = (
            (normalReadings / sensor.history.length) *
            100
        ).toFixed(0);

        return {
            critical: criticalReadings,
            warning: warningReadings,
            health: healthPercentage,
        };
    }, [sensor]);

    const chartData: SensorReading[] = useMemo(() => {
        if (!sensor) return [];

        let hoursBack = 24;
        let step = 1;

        switch (timeRange) {
            case 'day':
                hoursBack = 24;
                step = 1;
                break;
            case 'week':
                hoursBack = 24 * 7;
                step = 3;
                break;
            case 'month':
                hoursBack = 24 * 30;
                step = 12;
                break;
            case 'year':
                hoursBack = 24 * 365;
                step = 72;
                break;
        }

        return sensor.history
            .slice(-hoursBack)
            .filter((_, i) => i % step === 0);
    }, [sensor, timeRange]);

    const stats = useMemo(() => {
        const values = chartData.map((r) => r.value);
        if (!values.length) {
            return { avg: '0', min: '0', max: '0', trend: '0' };
        }

        const avg = (
            values.reduce((sum, v) => sum + v, 0) / values.length
        ).toFixed(2);
        const min = Math.min(...values).toFixed(2);
        const max = Math.max(...values).toFixed(2);
        const trend = values[values.length - 1] - values[0];
        const trendPercent = ((trend / values[0]) * 100).toFixed(1);

        return { avg, min, max, trend: trendPercent };
    }, [chartData]);

    const formatTooltipTime = (timestamp: string) => {
        const date = new Date(timestamp);
        switch (timeRange) {
            case 'day':
                return date.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                });
            case 'week':
                return date.toLocaleDateString('en-US', {
                    weekday: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                });
            case 'month':
                return date.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                });
            case 'year':
                return date.toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                });
            default:
                return date.toLocaleString();
        }
    };

    const handleTimeRangeChange = (
        _event: React.MouseEvent<HTMLElement>,
        newRange: TimeRange | null,
    ) => {
        if (newRange !== null) setTimeRange(newRange);
    };

    const handleChartMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
        if (!sensor || chartData.length === 0) return;

        const svg = e.currentTarget;
        const rect = svg.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const relativeX = x / rect.width;

        const index = Math.round(relativeX * (chartData.length - 1));
        if (index >= 0 && index < chartData.length) {
            const point = chartData[index];
            const svgX = (index / (chartData.length - 1)) * 800;
            const svgY =
                280 -
                ((point.value - sensor.minValue) /
                    (sensor.maxValue - sensor.minValue)) *
                240;

            setHoveredPoint({
                x: svgX,
                y: svgY,
                value: point.value,
                time: formatTooltipTime(point.timestamp),
            });
        }
    };

    const handleChartMouseLeave = () => {
        setHoveredPoint(null);
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError || !device || !sensor) {
        return (
            <ErrorScreen
                title="Sensor not found"
                description="We couldn't load this sensor or device. It may not exist or the link is incorrect."
                onRetry={() => router.refresh()}
            />
        );
    }

    const isDeviceOnline = device.isOnline;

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
                    isDeviceOnline={isDeviceOnline}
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
                    <Box
                        sx={{
                            flex: { xs: 1, md: 2 },
                            order: { xs: 1, md: 1 },
                            minHeight: { xs: 320, md: 'auto' },
                            height: { xs: 'auto', md: '100%' },
                            display: 'flex',
                        }}
                    >
                        <SensorChartBlock
                            sensor={sensor}
                            timeRange={timeRange}
                            stats={stats}
                            chartData={chartData}
                            hoveredPoint={hoveredPoint}
                            onTimeRangeChange={handleTimeRangeChange}
                            onChartMouseMove={handleChartMouseMove}
                            onChartMouseLeave={handleChartMouseLeave}
                        />
                    </Box>

                    <Box
                        sx={{
                            flex: { xs: 1, md: 1 },
                            order: { xs: 2, md: 2 },
                            height: { xs: 'auto', md: '100%' },
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 1.5,
                        }}
                    >
                        <RightColumn
                            sensor={sensor}
                            isDeviceOnline={isDeviceOnline}
                            stats={sensorStats}
                        />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
