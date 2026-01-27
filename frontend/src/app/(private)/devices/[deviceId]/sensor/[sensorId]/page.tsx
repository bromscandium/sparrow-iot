'use client';

import { useState, useMemo, useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { SensorHeader } from '@/components/pages/sensorDashboard/SensorHeader';
import { SensorChart } from '@/components/pages/sensorDashboard/SensorChart';
import { SensorSidebar } from '@/components/pages/sensorDashboard/SensorSidebar';
import { ErrorScreen } from '@/components/common/screens/ErrorScreen';
import { fetchDeviceByIdThunk } from '@/libs/redux/slices/devices';
import { fetchSensorReadingsThunk, clearReadings } from '@/libs/redux/slices/sensors';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { useWebSocket } from '@/hooks';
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
    const deviceId = Number(params.deviceId);
    const sensorId = Number(params.sensorId);
    const dispatch = useDispatch<AppDispatch>();

    const { selectedDevice: device, loading: deviceLoading, error: deviceError } = useSelector(
        (state: RootState) => state.devices
    );
    const { readings, loading: readingsLoading, error: readingsError } = useSelector(
        (state: RootState) => state.sensors
    );

    useWebSocket();

    const [timeRange, setTimeRange] = useState<TimeRange>('day');
    const [hoveredPoint, setHoveredPoint] = useState<HoveredPointData | null>(null);

    useEffect(() => {
        if (deviceId) {
            dispatch(fetchDeviceByIdThunk(deviceId));
        }
    }, [dispatch, deviceId]);

    useEffect(() => {
        if (sensorId) {
            dispatch(fetchSensorReadingsThunk({ sensorId, limit: 1000 }));
        }
        return () => {
            dispatch(clearReadings());
        };
    }, [dispatch, sensorId]);

    const sensor = useMemo(() => {
        return device?.sensors.find((s) => s.id === sensorId) ?? null;
    }, [device, sensorId]);

    const chartData = useMemo(() => filterChartData(readings, timeRange), [readings, timeRange]);
    const stats = useMemo(() => calculateChartStats(chartData), [chartData]);

    const { minValue, maxValue } = useMemo(() => {
        if (chartData.length === 0) return { minValue: 0, maxValue: 100 };
        const values = chartData.map(d => d.value);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const padding = (max - min) * 0.1 || 10;
        return { minValue: min - padding, maxValue: max + padding };
    }, [chartData]);

    const loading = deviceLoading || readingsLoading;
    const error = deviceError || readingsError;

    if (loading && !device) {
        return (
            <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <ErrorScreen
                title="Error loading sensor"
                description={error}
                onRetry={() => {
                    dispatch(fetchDeviceByIdThunk(deviceId));
                    dispatch(fetchSensorReadingsThunk({ sensorId, limit: 1000 }));
                }}
            />
        );
    }

    if (!device || !sensor) {
        return (
            <ErrorScreen
                title="Sensor not found"
                description="We couldn't load this sensor or device. It may not exist or the link is incorrect."
                onRetry={() => router.back()}
            />
        );
    }

    const handleTimeRangeChange = (_: React.MouseEvent<HTMLElement>, newRange: TimeRange | null) => {
        if (newRange) setTimeRange(newRange);
    };

    const handleChartMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
        setHoveredPoint(
            calculateHoveredPoint(
                e,
                chartData,
                minValue,
                maxValue,
                timeRange
            )
        );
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
                    onBack={() => router.back()}
                />
            </Box>

            <Box sx={{ flex: 1, overflowY: 'auto', width: '100%' }}>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: 'stretch',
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

                    <Box sx={{ flex: { xs: 1, md: 1 }, display: 'flex', flexDirection: 'column' }}>
                        <SensorSidebar sensor={sensor} readings={readings} />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
