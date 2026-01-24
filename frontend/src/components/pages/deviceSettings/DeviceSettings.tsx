'use client';

import { useEffect } from 'react';
import { Box, Card, CardContent, Divider, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import type { DeviceRead } from '@/interfaces';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { setSelectedDevice, updateDeviceThunk } from '@/libs/redux/slices/devices';
import { updateSensorThunk } from '@/libs/redux/slices/sensors';
import { GeneralSection } from './GeneralSection';
import { NotificationsSection } from './NotificationsSection';
import { SensorsSection } from './SensorsSection';

type DeviceSettingsProps = {
    device: DeviceRead;
};

export function DeviceSettings({ device }: DeviceSettingsProps) {
    const dispatch = useDispatch<AppDispatch>();
    const selectedDevice = useSelector((state: RootState) => state.devices.selectedDevice);

    useEffect(() => {
        dispatch(setSelectedDevice(device));
    }, [device, dispatch]);

    const currentDevice = selectedDevice ?? device;

    const handleSave = async () => {
        await dispatch(updateDeviceThunk({
            id: device.id,
            data: {
                name: currentDevice.name,
                location: currentDevice.location,
                alerts_enabled: currentDevice.alerts_enabled,
                email_notifications: currentDevice.email_notifications,
            }
        }));

        for (const sensor of currentDevice.sensors) {
            const originalSensor = device.sensors.find(s => s.id === sensor.id);
            if (originalSensor &&
                (originalSensor.enabled !== sensor.enabled ||
                 originalSensor.min_value !== sensor.min_value ||
                 originalSensor.max_value !== sensor.max_value)) {
                await dispatch(updateSensorThunk({
                    id: sensor.id,
                    data: {
                        enabled: sensor.enabled,
                        min_value: sensor.min_value,
                        max_value: sensor.max_value,
                    }
                }));
            }
        }
    };

    const handleCancel = () => {
        dispatch(setSelectedDevice(device));
    };

    const handleNameChange = (name: string) => {
        if (selectedDevice) {
            dispatch(setSelectedDevice({ ...selectedDevice, name }));
        }
    };

    const handleLocationChange = (location: string) => {
        if (selectedDevice) {
            dispatch(setSelectedDevice({ ...selectedDevice, location }));
        }
    };

    const handleNotificationChange = (key: 'alerts_enabled' | 'email_notifications', value: boolean) => {
        if (selectedDevice) {
            dispatch(setSelectedDevice({ ...selectedDevice, [key]: value }));
        }
    };

    const handleSensorToggle = (sensorId: number, enabled: boolean) => {
        if (selectedDevice) {
            const updatedSensors = selectedDevice.sensors.map((s) =>
                s.id === sensorId ? { ...s, enabled } : s
            );
            dispatch(setSelectedDevice({ ...selectedDevice, sensors: updatedSensors }));
        }
    };

    const handleSensorMinMaxChange = (sensorId: number, minValue: number | null, maxValue: number | null) => {
        if (selectedDevice) {
            const updatedSensors = selectedDevice.sensors.map((s) =>
                s.id === sensorId ? { ...s, min_value: minValue, max_value: maxValue } : s
            );
            dispatch(setSelectedDevice({ ...selectedDevice, sensors: updatedSensors }));
        }
    };

    return (
        <Card sx={{ borderRadius: 2, boxShadow: 1, bgcolor: 'background.paper' }}>
            <CardContent sx={{ p: 3 }}>
                <GeneralSection
                    name={currentDevice.name}
                    location={currentDevice.location}
                    isOnline={currentDevice.is_online}
                    onNameChange={handleNameChange}
                    onLocationChange={handleLocationChange}
                />

                <Divider sx={{ my: 2 }} />

                <NotificationsSection
                    alertsEnabled={currentDevice.alerts_enabled}
                    emailNotifications={currentDevice.email_notifications}
                    onChange={handleNotificationChange}
                />

                <Divider sx={{ my: 2 }} />

                <SensorsSection
                    sensors={currentDevice.sensors}
                    isDeviceOnline={currentDevice.is_online}
                    onToggle={handleSensorToggle}
                    onMinMaxChange={handleSensorMinMaxChange}
                />

                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
                    <Button variant="outlined" onClick={handleCancel}>
                        Cancel
                    </Button>
                    <Button variant="contained" onClick={handleSave}>
                        Save changes
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}
