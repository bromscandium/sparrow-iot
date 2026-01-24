'use client';

import { useEffect } from 'react';
import { Box, Card, CardContent, Grid, Typography, CircularProgress } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import DevicesIcon from '@mui/icons-material/Devices';
import SensorsIcon from '@mui/icons-material/Sensors';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { fetchUsersThunk } from '@/libs/redux/slices/users';
import { fetchDevicesThunk } from '@/libs/redux/slices/devices';
import { CenteredScreen, ErrorScreen } from '@/components';
import { StatCard } from '@/components/pages/adminDashboard';

export default function AdminDashboardPage() {
    const dispatch = useDispatch<AppDispatch>();
    const { users, loading: usersLoading } = useSelector((state: RootState) => state.user);
    const { devices, loading: devicesLoading } = useSelector((state: RootState) => state.devices);

    useEffect(() => {
        dispatch(fetchUsersThunk());
        dispatch(fetchDevicesThunk());
    }, [dispatch]);

    const totalSensors = devices.reduce((acc, device) => acc + device.sensors.length, 0);
    const onlineDevices = devices.filter((d) => d.is_online).length;

    const stats = [
        {
            title: 'Total Users',
            value: users.length,
            icon: <PeopleIcon sx={{ color: 'white', fontSize: 28 }} />,
            color: '#3b82f6',
        },
        {
            title: 'Total Devices',
            value: devices.length,
            icon: <DevicesIcon sx={{ color: 'white', fontSize: 28 }} />,
            color: '#10b981',
        },
        {
            title: 'Online Devices',
            value: onlineDevices,
            icon: <DevicesIcon sx={{ color: 'white', fontSize: 28 }} />,
            color: '#f59e0b',
        },
        {
            title: 'Total Sensors',
            value: totalSensors,
            icon: <SensorsIcon sx={{ color: 'white', fontSize: 28 }} />,
            color: '#8b5cf6',
        },
    ];

    if (!users || !devices) {
        return (
            <ErrorScreen
                title="Dashboard unavailable"
                description="We couldn't load your dashboard right now. Please try again later."
                onRetry={() => window.location.reload()}
            />
        );
    }

    if (usersLoading || devicesLoading) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" mb={4}>
                Admin Dashboard
            </Typography>

            <Grid container spacing={3}>
                {stats.map((stat) => (
                    <Grid key={stat.title} size={{ xs: 12, sm: 6, md: 3 }}>
                        <StatCard {...stat} />
                    </Grid>
                ))}
            </Grid>

            <Box mt={4}>
                <Card>
                    <CardContent>
                        <Typography color="text.secondary">
                            Welcome to the admin panel. Use the sidebar to navigate to different sections.
                        </Typography>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}
