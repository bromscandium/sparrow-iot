'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    Button,
    CircularProgress,
    Divider,
    Grid,
    IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/libs/redux/store';
import { deleteDeviceThunk } from '@/libs/redux/slices/devices';
import { deviceApi } from '@/api/devices';
import { DeviceRead, SensorRead } from '@/interfaces';
import { Routes } from '@/constants';
import { CenteredScreen, BackButton, InfoField, DeleteDialog } from '@/components';
import { DataTable, Column } from '@/components/common/search';

export default function AdminDeviceDetailPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const deviceId = Number(params.deviceId);

    const [device, setDevice] = useState<DeviceRead | null>(null);
    const [loading, setLoading] = useState(true);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    useEffect(() => {
        const fetchDevice = async () => {
            try {
                const data = await deviceApi.getById(deviceId);
                setDevice(data);
            } catch (error) {
                console.error('Failed to fetch device:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDevice();
    }, [deviceId]);

    const handleDelete = async () => {
        try {
            await dispatch(deleteDeviceThunk(deviceId)).unwrap();
            router.push(Routes.Admin.Devices.href);
        } catch (error) {
            console.error('Failed to delete device:', error);
        }
    };

    const handleViewSensor = (sensorId: number) => {
        router.push(`${Routes.Admin.Devices.href}/${deviceId}/sensors/${sensorId}`);
    };

    const sensorColumns: Column<SensorRead>[] = [
        {
            id: 'type',
            label: 'Type',
            render: (sensor) => (
                <Box>
                    <Typography fontWeight={500} sx={{ textTransform: 'capitalize' }}>
                        {sensor.type}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        ID: {sensor.id}
                    </Typography>
                </Box>
            ),
        },
        {
            id: 'currentValue',
            label: 'Current Value',
            render: (sensor) =>
                sensor.current_value !== null ? `${sensor.current_value} ${sensor.unit}` : '—',
        },
        {
            id: 'status',
            label: 'Status',
            render: (sensor) => (
                <Chip
                    label={sensor.status.toUpperCase()}
                    size="small"
                    sx={{
                        bgcolor: sensor.status === 'good'
                            ? '#10B981'
                            : sensor.status === 'warning'
                            ? '#3B82F6'
                            : '#EF4444',
                        color: '#FFFFFF',
                        fontWeight: 600,
                    }}
                />
            ),
        },
        {
            id: 'enabled',
            label: 'Enabled',
            render: (sensor) => (
                <Chip
                    label={sensor.enabled ? 'Yes' : 'No'}
                    size="small"
                    color={sensor.enabled ? 'success' : 'default'}
                    sx={sensor.enabled ? { color: '#FFFFFF' } : undefined}
                />
            ),
        },
        {
            id: 'actions',
            label: 'Actions',
            align: 'right',
            render: (sensor) => (
                <IconButton
                    size="small"
                    onClick={() => handleViewSensor(sensor.id)}
                    title="View sensor details"
                >
                    <VisibilityIcon fontSize="small" />
                </IconButton>
            ),
        },
    ];

    if (loading) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    if (!device) {
        return (
            <Box>
                <BackButton
                    label="Back to Devices"
                    onClick={() => router.push(Routes.Admin.Devices.href)}
                />
                <Typography>Device not found</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <BackButton
                label="Back to Devices"
                onClick={() => router.push(Routes.Admin.Devices.href)}
            />

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                        <Box>
                            <Typography variant="h5" fontWeight="bold">
                                {device.name}
                            </Typography>
                            <Typography color="text.secondary">Device ID: {device.id}</Typography>
                            <Chip
                                label={device.is_online ? 'Online' : 'Offline'}
                                size="small"
                                color={device.is_online ? 'success' : 'error'}
                                sx={{ mt: 1 }}
                            />
                        </Box>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            onClick={() => setDeleteDialogOpen(true)}
                        >
                            Delete Device
                        </Button>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Device Details
                    </Typography>

                    <Grid container spacing={3}>
                        {[
                            { label: 'Location', value: device.location || 'Unknown' },
                            { label: 'Alerts Enabled', value: device.alerts_enabled ? 'Yes' : 'No' },
                            { label: 'Email Notifications', value: device.email_notifications ? 'Yes' : 'No' },
                            { label: 'Offline Timeout', value: `${device.offline_timeout}s` },
                            { label: 'Last Seen', value: device.last_seen ? new Date(device.last_seen).toLocaleString() : 'Never' },
                            { label: 'Created At', value: new Date(device.created_at).toLocaleString() },
                        ].map((field) => (
                            <InfoField key={field.label} label={field.label} value={field.value} md={3} />
                        ))}
                    </Grid>
                </CardContent>
            </Card>

            <Card>
                <CardContent>
                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Sensors ({device.sensors.length})
                    </Typography>

                    <DataTable
                        columns={sensorColumns}
                        data={device.sensors}
                        keyExtractor={(sensor) => sensor.id}
                        emptyMessage="No sensors found for this device."
                    />
                </CardContent>
            </Card>

            <DeleteDialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Device"
                itemName={device.name}
                description="This will also delete all associated sensors and readings."
            />
        </Box>
    );
}
