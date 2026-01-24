'use client';

import { useEffect } from 'react';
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
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/libs/redux/store';
import {
    fetchSensorByIdThunk,
    fetchSensorReadingsThunk,
    deleteSensorThunk,
    setSelectedSensor,
    clearReadings,
} from '@/libs/redux/slices/sensors';
import { Routes } from '@/constants';
import { CenteredScreen, BackButton, InfoField, DeleteDialog } from '@/components';
import { useState } from 'react';

export default function AdminSensorDetailPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const deviceId = Number(params.deviceId);
    const sensorId = Number(params.sensorId);

    const { selectedSensor: sensor, readings, loading } = useSelector(
        (state: RootState) => state.sensors
    );
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchSensorByIdThunk(sensorId));
        dispatch(fetchSensorReadingsThunk({ sensorId, limit: 10 }));

        return () => {
            dispatch(setSelectedSensor(null));
            dispatch(clearReadings());
        };
    }, [dispatch, sensorId]);

    const handleDelete = async () => {
        try {
            await dispatch(deleteSensorThunk(sensorId)).unwrap();
            router.push(`${Routes.Admin.Devices.href}/${deviceId}`);
        } catch (error) {
            console.error('Failed to delete sensor:', error);
        }
    };

    const handleBack = () => {
        router.push(`${Routes.Admin.Devices.href}/${deviceId}`);
    };

    if (loading && !sensor) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    if (!sensor) {
        return (
            <Box>
                <BackButton label="Back to Device" onClick={handleBack} />
                <Typography>Sensor not found</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <BackButton label="Back to Device" onClick={handleBack} />

            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                        <Box>
                            <Typography variant="h5" fontWeight="bold" sx={{ textTransform: 'capitalize' }}>
                                {sensor.type} Sensor
                            </Typography>
                            <Typography color="text.secondary">Sensor ID: {sensor.id}</Typography>
                            <Box display="flex" gap={1} mt={1}>
                                <Chip
                                    label={sensor.status}
                                    size="small"
                                    color={
                                        sensor.status === 'normal'
                                            ? 'success'
                                            : sensor.status === 'warning'
                                            ? 'warning'
                                            : 'error'
                                    }
                                />
                                <Chip
                                    label={sensor.enabled ? 'Enabled' : 'Disabled'}
                                    size="small"
                                    color={sensor.enabled ? 'success' : 'default'}
                                />
                            </Box>
                        </Box>
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            onClick={() => setDeleteDialogOpen(true)}
                        >
                            Delete Sensor
                        </Button>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Sensor Details
                    </Typography>

                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <Typography variant="body2" color="text.secondary">
                                Current Value
                            </Typography>
                            <Typography variant="h5" fontWeight="bold">
                                {sensor.current_value !== null
                                    ? `${sensor.current_value} ${sensor.unit}`
                                    : '—'}
                            </Typography>
                        </Grid>
                        {[
                            { label: 'Unit', value: sensor.unit || '—' },
                            { label: 'Min Value', value: sensor.min_value ?? '—' },
                            { label: 'Max Value', value: sensor.max_value ?? '—' },
                            { label: 'Last Updated', value: sensor.last_updated ? new Date(sensor.last_updated).toLocaleString() : 'Never' },
                        ].map((field) => (
                            <InfoField key={field.label} label={field.label} value={field.value} md={3} />
                        ))}
                    </Grid>
                </CardContent>
            </Card>

            <Card>
                <CardContent>
                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Recent Readings
                    </Typography>

                    {readings.length === 0 ? (
                        <Typography color="text.secondary">No readings available.</Typography>
                    ) : (
                        <Box>
                            {readings.map((reading, index) => (
                                <Box
                                    key={index}
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    py={1}
                                    borderBottom={index < readings.length - 1 ? 1 : 0}
                                    borderColor="divider"
                                >
                                    <Typography fontWeight={500}>
                                        {reading.value} {sensor.unit}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {new Date(reading.timestamp).toLocaleString()}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    )}
                </CardContent>
            </Card>

            <DeleteDialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete Sensor"
                itemName={`${sensor.type} sensor`}
                description="This will also delete all readings."
            />
        </Box>
    );
}
