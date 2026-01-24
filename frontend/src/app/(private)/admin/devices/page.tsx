'use client';

import { useEffect, useState, useMemo } from 'react';
import { Box, Typography, Chip, IconButton, CircularProgress } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { fetchDevicesThunk } from '@/libs/redux/slices/devices';
import { Routes } from '@/constants';
import { CenteredScreen } from '@/components';
import { SearchBar, DataTable, ListInfo, Column } from '@/components/common/search';
import { DeviceRead } from '@/interfaces';

export default function AdminDevicesPage() {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const { devices, loading } = useSelector((state: RootState) => state.devices);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        dispatch(fetchDevicesThunk());
    }, [dispatch]);

    const filteredDevices = useMemo(() => {
        if (!searchQuery.trim()) return devices;
        const query = searchQuery.toLowerCase();
        return devices.filter((device) => device.name.toLowerCase().includes(query));
    }, [devices, searchQuery]);

    const handleViewDevice = (deviceId: number) => {
        router.push(`${Routes.Admin.Devices.href}/${deviceId}`);
    };

    const columns: Column<DeviceRead>[] = [
        {
            id: 'device',
            label: 'Device',
            render: (device) => (
                <Box>
                    <Typography fontWeight={500}>{device.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                        ID: {device.id}
                    </Typography>
                </Box>
            ),
        },
        {
            id: 'status',
            label: 'Status',
            render: (device) => (
                <Chip
                    label={device.is_online ? 'Online' : 'Offline'}
                    size="small"
                    color={device.is_online ? 'success' : 'error'}
                />
            ),
        },
        {
            id: 'sensors',
            label: 'Sensors',
            render: (device) => device.sensors.length,
        },
        {
            id: 'lastSeen',
            label: 'Last Seen',
            render: (device) =>
                device.last_seen ? new Date(device.last_seen).toLocaleString() : 'Never',
        },
        {
            id: 'created',
            label: 'Created',
            render: (device) => new Date(device.created_at).toLocaleDateString(),
        },
        {
            id: 'actions',
            label: 'Actions',
            align: 'right',
            render: (device) => (
                <IconButton
                    size="small"
                    onClick={() => handleViewDevice(device.id)}
                    title="View device details"
                >
                    <VisibilityIcon fontSize="small" />
                </IconButton>
            ),
        },
    ];

    if (loading && devices.length === 0) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" mb={4}>
                Device Management
            </Typography>

            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search devices by name..."
            />

            <DataTable
                columns={columns}
                data={filteredDevices}
                keyExtractor={(device) => device.id}
                emptyMessage="No devices found."
                searchQuery={searchQuery}
            />

            <ListInfo filtered={filteredDevices.length} total={devices.length} itemName="devices" />
        </Box>
    );
}
