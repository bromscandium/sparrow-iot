'use client';

import { useEffect, useState } from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import { DeviceSchema } from '@/interfaces';
import { mockDevices } from '@/mocks/mockDevices';
import { SensorCard } from '@/components/Cards/SensorCard';
import GeneralSection from '@/components/Sections/GeneralSection';
import { LoadingScreen } from '@/components/Screens/LoadingScreen';
import { ErrorScreen } from '@/components/Screens/ErrorScreen';
import { ErrorBoundary } from '@/components/Common';

export default function DeviceDashboard() {
    const router = useRouter();
    const params = useParams();
    const deviceId = params.id as string;

    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [device, setDevice] = useState<DeviceSchema | null>(null);

    useEffect(() => {
        setIsLoading(true);
        setIsError(false);

        const timer = setTimeout(() => {
            const found = mockDevices.find((d) => d.id === deviceId);

            if (!found) {
                setIsError(true);
                setDevice(null);
            } else {
                setDevice(found);
            }

            setIsLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [deviceId]);

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError || !device) {
        return (
            <ErrorScreen
                title="Device not found"
                description="We couldn't find this device. It may have been removed or the ID is incorrect."
                onRetry={() => router.refresh()}
            />
        );
    }

    const sensorsForDevice = device.sensorList;
    const isConnected = device.isOnline;

    const handleSensorClick = (sensorId: string) => {
        router.push(`/devices/${device.id}/sensor/${sensorId}`);
    };

    return (
        <ErrorBoundary>
            <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: 4 }}>
                <Container maxWidth="xl">
                    <GeneralSection sensors={sensorsForDevice} isConnected={isConnected} />

                    <Box mb={3}>
                        <Typography variant="h5" fontWeight="bold" mb={3}>
                            Sensors
                        </Typography>
                        <Grid container spacing={3}>
                            {sensorsForDevice.map((sensor) => (
                                <Grid key={sensor.id} size={{ xs: 12, md: 6 }}>
                                    <SensorCard
                                        sensor={sensor}
                                        deviceOnline={device.isOnline}
                                        onClick={() => handleSensorClick(sensor.id)}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Container>
            </Box>
        </ErrorBoundary>
    );
}
