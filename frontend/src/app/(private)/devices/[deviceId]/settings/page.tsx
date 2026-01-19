'use client';

import { Box, Container, Typography } from '@mui/material';
import { useParams } from 'next/navigation';
import { mockDevices } from '@/mocks/mockDevices';
import { DeviceSettings } from '@/components/pages/deviceSettings/DeviceSettings';
import { ErrorScreen } from '@/components/common/screens/ErrorScreen';

export default function DeviceSettingsPage() {
    const params = useParams();
    const deviceId = params.deviceId as string;

    const device = mockDevices.find((d) => d.id === deviceId);

    if (!device) {
        return (
            <ErrorScreen
                title="Device not found"
                description="We couldn't load settings for this device. Please check the link or try again."
            />
        );
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
            <Container maxWidth="md">
                <Typography variant="h4" fontWeight={700} mb={1}>
                    {device.name} settings
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Configure how this device behaves and sends alerts.
                </Typography>

                <DeviceSettings device={device} />
            </Container>
        </Box>
    );
}
