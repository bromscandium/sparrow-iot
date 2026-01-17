'use client';

import { useEffect, useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Divider,
    Stack,
    Typography,
    Switch,
    TextField,
    Chip,
    Button,
} from '@mui/material';
import type { Device } from '@/data/mockDevices';
import type { Sensor } from '@/data/mockSensors';

type DeviceSettingsProps = {
    device: Device;
    sensors?: Sensor[];
    onSave?: (updated: Partial<Device>) => void;
};

const STORAGE_KEY_PREFIX = 'device-settings-';

export function DeviceSettings({ device, sensors = [], onSave }: DeviceSettingsProps) {
    const storageKey = `${STORAGE_KEY_PREFIX}${device.id}`;

    const [name, setName] = useState(device.name);
    const [location, setLocation] = useState(device.location);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        try {
            const raw = window.localStorage.getItem(storageKey);
            if (!raw) return;

            const parsed = JSON.parse(raw) as { name?: string; location?: string };
            if (parsed.name) setName(parsed.name);
            if (parsed.location) setLocation(parsed.location);
        } catch (e) {
            console.error('Failed to read device settings from localStorage', e);
        }
    }, [storageKey]);

    const handleSave = () => {
        const updated = {
            id: device.id,
            name,
            location,
        };

        onSave?.(updated);

        if (typeof window !== 'undefined') {
            try {
                window.localStorage.setItem(storageKey, JSON.stringify(updated));
            } catch (e) {
                console.error('Failed to save device settings to localStorage', e);
            }
        }
    };

    const handleCancel = () => {
        setName(device.name);
        setLocation(device.location);
    };

    return (
        <Card
            sx={{
                borderRadius: 2,
                boxShadow: 1,
                bgcolor: 'background.paper',
            }}
        >
            <CardContent sx={{ p: 3 }}>

                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    General
                </Typography>

                <Stack spacing={2.5} mb={3}>
                    <TextField
                        label="Device name"
                        fullWidth
                        size="small"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <TextField
                        label="Location"
                        fullWidth
                        size="small"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Status
                        </Typography>
                        <Chip
                            label={device.isOnline ? 'Online' : 'Offline'}
                            size="small"
                            color={device.isOnline ? 'success' : 'default'}
                        />
                    </Box>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    Notifications
                </Typography>

                <Stack spacing={1.75} mb={3}>
                    <RowWithSwitch
                        title="Alerts enabled"
                        description="Receive alerts when any sensor goes into a critical state."
                        defaultChecked
                    />
                    <RowWithSwitch
                        title="Email notifications"
                        description="Send alerts to your email address."
                    />
                    <RowWithSwitch
                        title="In-app notifications"
                        description="Show alerts in the dashboard."
                        defaultChecked
                    />
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    Sensors
                </Typography>

                <Stack spacing={1.25} mb={3}>
                    <Typography variant="caption" color="text.secondary">
                        Enable or disable sensors for this device.
                    </Typography>

                    {sensors.map((sensor) => (
                        <Box
                            key={sensor.id}
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                p: 1.25,
                                borderRadius: 1.5,
                                bgcolor: '#F9FAFB',
                                border: '1px solid #E5E7EB',
                                opacity: sensor.enabled ? 1 : 0.6,
                            }}
                        >
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                                <Typography variant="body2" fontWeight={600}>
                                    {sensor.name}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ textTransform: 'capitalize' }}
                                >
                                    {sensor.type} · {sensor.unit}
                                </Typography>
                            </Box>

                            <Stack direction="row" spacing={1} alignItems="center">
                                <Chip
                                    label={sensor.status}
                                    size="small"
                                    className={`status-chip-${sensor.status}`}
                                    sx={{
                                        textTransform: 'uppercase',
                                        fontSize: 10,
                                        opacity: device.isOnline ? 1 : 0.5,
                                    }}
                                />
                                <Switch
                                    checked={device.isOnline ? sensor.enabled : false}
                                    disabled={!device.isOnline}
                                />
                            </Stack>
                        </Box>
                    ))}
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Typography variant="subtitle1" fontWeight={600} mb={2}>
                    Device update
                </Typography>

                <Stack spacing={1.5}>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                        }}
                    >
                        <Box>
                            <Typography variant="body2" fontWeight={600}>
                                Firmware
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Last seen {new Date(device.lastSeen).toLocaleString()}
                            </Typography>
                        </Box>
                        <Chip
                            label="v1.0.0"
                            size="small"
                            sx={{ fontFamily: 'monospace' }}
                        />
                    </Box>

                    <RowWithSwitch
                        title="Auto-update firmware"
                        description="Automatically install stable updates when the device is idle."
                    />
                </Stack>

                <Box
                    sx={{
                        mt: 4,
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: 1.5,
                    }}
                >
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

type RowWithSwitchProps = {
    title: string;
    description?: string;
    defaultChecked?: boolean;
};

function RowWithSwitch({ title, description, defaultChecked }: RowWithSwitchProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2,
            }}
        >
            <Box>
                <Typography variant="body2" fontWeight={600}>
                    {title}
                </Typography>
                {description && (
                    <Typography variant="caption" color="text.secondary">
                        {description}
                    </Typography>
                )}
            </Box>
            <Switch defaultChecked={defaultChecked} />
        </Box>
    );
}
