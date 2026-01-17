'use client';

import { useEffect, useState } from 'react';
import { Box, Container, Typography } from '@mui/material';
import { useParams } from 'next/navigation';
import { mockDevices } from '@/data/mockDevices';
import { mockSensors } from '@/data/mockSensors';
import { DeviceSettings } from '@/components/Devices/DeviceSettings';
import { LoadingScreen } from '@/components/Screens/LoadingScreen';
import { ErrorScreen } from '@/components/Screens/ErrorScreen';

export default function DeviceSettingsPage() {
    const params = useParams();
    const deviceId = params.id as string;

    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [device, setDevice] =
        useState<(typeof mockDevices)[number] | null>(null);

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
                description="We couldn't load settings for this device. Please check the link or try again."
            />
        );
    }

    const sensorsForDevice = mockSensors.filter((s) =>
        device.sensorIds.includes(s.id),
    );

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
            <Container maxWidth="md">
                <Typography variant="h4" fontWeight={700} mb={1}>
                    {device.name} settings
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Configure how this device behaves and sends alerts.
                </Typography>

                <DeviceSettings device={device} sensors={sensorsForDevice} />
            </Container>
        </Box>
    );
}
