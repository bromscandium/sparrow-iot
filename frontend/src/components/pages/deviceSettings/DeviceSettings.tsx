'use client';

import { useEffect } from 'react';
import { Box, Card, CardContent, Divider, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import type { DeviceSchema } from '@/interfaces';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { setSelectedDevice, updateDevice } from '@/libs/redux/slices/device';
import { GeneralSection } from './GeneralSection';
import { NotificationsSection } from './NotificationsSection';
import { SensorsSection } from './SensorsSection';
import { DeviceUpdateSection } from './DeviceUpdateSection';

type DeviceSettingsProps = {
    device: DeviceSchema;
};

export function DeviceSettings({ device}: DeviceSettingsProps) {
    const dispatch = useDispatch<AppDispatch>();
    const selectedDevice = useSelector((state: RootState) => state.devices.selectedDevice);

    useEffect(() => {
        dispatch(setSelectedDevice(device));
    }, [device, dispatch]);

    const currentDevice = selectedDevice ?? device;

    const handleSave = () => {
        console.log('Settings saved:', currentDevice);
    };

    const handleCancel = () => {
        dispatch(setSelectedDevice(device));
    };

    const handleNameChange = (name: string) => {
        dispatch(updateDevice({ id: device.id, data: { name } }));
        if (selectedDevice) {
            dispatch(setSelectedDevice({ ...selectedDevice, name }));
        }
    };

    const handleLocationChange = (location: string) => {
        dispatch(updateDevice({ id: device.id, data: { location } }));
        if (selectedDevice) {
            dispatch(setSelectedDevice({ ...selectedDevice, location }));
        }
    };

    const handleNotificationChange = (key: 'alertsEnabled' | 'emailNotifications' | 'inAppNotifications', value: boolean) => {
        dispatch(updateDevice({ id: device.id, data: { notifications: { [key]: value } } }));
        if (selectedDevice) {
            dispatch(setSelectedDevice({
                ...selectedDevice,
                notifications: { ...selectedDevice.notifications, [key]: value },
            }));
        }
    };

    const handleSensorToggle = (sensorId: string, enabled: boolean) => {
        if (selectedDevice) {
            const updatedSensors = selectedDevice.sensorList.map((s) =>
                s.id === sensorId ? { ...s, enabled } : s
            );
            dispatch(setSelectedDevice({ ...selectedDevice, sensorList: updatedSensors }));
        }
    };

    const handleAutoUpdateChange = (autoUpdateFirmware: boolean) => {
        dispatch(updateDevice({ id: device.id, data: { autoUpdateFirmware } }));
        if (selectedDevice) {
            dispatch(setSelectedDevice({ ...selectedDevice, autoUpdateFirmware }));
        }
    };

    return (
        <Card sx={{ borderRadius: 2, boxShadow: 1, bgcolor: 'background.paper' }}>
            <CardContent sx={{ p: 3 }}>
                <GeneralSection
                    name={currentDevice.name}
                    location={currentDevice.location}
                    isOnline={currentDevice.isOnline}
                    onNameChange={handleNameChange}
                    onLocationChange={handleLocationChange}
                />

                <Divider sx={{ my: 2 }} />

                <NotificationsSection
                    notifications={currentDevice.notifications}
                    onChange={handleNotificationChange}
                />

                <Divider sx={{ my: 2 }} />

                <SensorsSection
                    sensors={currentDevice.sensorList}
                    isDeviceOnline={currentDevice.isOnline}
                    onToggle={handleSensorToggle}
                />

                <Divider sx={{ my: 2 }} />

                <DeviceUpdateSection
                    lastSeen={currentDevice.lastSeen}
                    autoUpdate={currentDevice.autoUpdateFirmware}
                    onAutoUpdateChange={handleAutoUpdateChange}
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
