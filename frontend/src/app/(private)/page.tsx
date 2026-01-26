'use client';

import { useEffect, useState, useMemo } from 'react';
import { Box, Typography, Chip, IconButton, CircularProgress, Alert } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SettingsIcon from '@mui/icons-material/Settings';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { fetchDevicesThunk } from '@/libs/redux/slices/devices';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { useWebSocket } from '@/hooks';
import { CenteredScreen, ErrorScreen } from '@/components';
import { SearchBar, DataTable, ListInfo, Column } from '@/components/common/search';
import { DeviceRead } from '@/interfaces';
import { Routes } from '@/constants';
import { statusColors } from '@/constants';

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { devices, loading, error } = useSelector((state: RootState) => state.devices);
  const [searchQuery, setSearchQuery] = useState('');

  useWebSocket();

  useEffect(() => {
    dispatch(fetchDevicesThunk());
  }, [dispatch]);

  const filteredDevices = useMemo(() => {
    if (!searchQuery.trim()) return devices;
    const query = searchQuery.toLowerCase();
    return devices.filter(
      (device) =>
        device.name.toLowerCase().includes(query) ||
        device.location.toLowerCase().includes(query)
    );
  }, [devices, searchQuery]);

  const handleViewDevice = (deviceId: number) => {
    router.push(`${Routes.Devices.href}/${deviceId}`);
  };

  const handleSettingsDevice = (deviceId: number) => {
    router.push(`${Routes.Devices.href}/${deviceId}/settings`);
  };

  const columns: Column<DeviceRead>[] = [
    {
      id: 'device',
      label: 'Device',
      render: (device) => (
        <Box>
          <Typography fontWeight={500}>{device.name}</Typography>
          <Typography variant="caption" color="text.secondary">
            {device.location || 'Unknown location'}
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
          sx={{
            bgcolor: device.is_online ? statusColors.good.color : statusColors.inactive.color,
            color: '#FFFFFF',
            fontWeight: 600,
          }}
        />
      ),
    },
    {
      id: 'lastSeen',
      label: 'Last Seen',
      render: (device) => (
        <Typography variant="body2" color="text.secondary">
          {device.last_seen ? new Date(device.last_seen).toLocaleString() : 'Never'}
        </Typography>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (device) => (
        <Box>
          <IconButton
            size="small"
            onClick={() => handleViewDevice(device.id)}
            title="View device"
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => handleSettingsDevice(device.id)}
            title="Device settings"
          >
            <SettingsIcon fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  if (!devices) {
    return (
      <ErrorScreen
        title="Device unavailable"
        description="We couldn't load your devices right now. Please try again later."
        onRetry={() => window.location.reload()}
      />
    );
  }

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
        Devices
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search devices by name or location..."
      />

      <DataTable
        columns={columns}
        data={filteredDevices}
        keyExtractor={(device) => device.id}
        emptyMessage="No devices found. Add your first device to get started."
        searchQuery={searchQuery}
      />

      <ListInfo filtered={filteredDevices.length} total={devices.length} itemName="devices" />
    </Box>
  );
}
