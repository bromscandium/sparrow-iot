'use client';

import { useState, useEffect } from 'react';
import {
    Box,
    List,
    ListItemButton,
    ListItemText,
    Typography,
    Button,
    Chip,
    IconButton,
    Stack,
    CircularProgress,
} from '@mui/material';
import DevicesIcon from '@mui/icons-material/Devices';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import { useRouter, useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDevicesThunk } from '@/libs/redux/slices/devices';
import { DeviceForm } from '@/components/common/forms/DeviceForm';
import { Routes } from '@/constants';
import { AppDispatch, RootState } from '@/libs/redux/store';

interface UserContentProps {
    onNavigate?: () => void;
}

export const UserContent = ({ onNavigate }: UserContentProps) => {
    const router = useRouter();
    const params = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const currentDeviceId = params?.deviceId as string;

    const { devices, loading } = useSelector((state: RootState) => state.devices);

    const [hoveredDevice, setHoveredDevice] = useState<number | null>(null);
    const [isDeviceFormOpen, setDeviceFormOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchDevicesThunk());
    }, [dispatch]);

    const handleDeviceClick = (deviceId: number) => {
        router.push(`${Routes.Devices.href}/${deviceId}`);
        onNavigate?.();
    };

    const handleDeviceSettings = (e: React.MouseEvent, deviceId: number) => {
        e.stopPropagation();
        router.push(`${Routes.Devices.href}/${deviceId}/settings`);
        onNavigate?.();
    };

    return (
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
            <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ px: 2, py: 1.5, mb: 0.5 }}
            >
                <DevicesIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                <Typography
                    className="sidebar-section-title"
                    sx={{ fontSize: 13, fontWeight: 600 }}
                >
                    Your Devices
                </Typography>
            </Stack>

            {loading && devices.length === 0 ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                    <CircularProgress size={24} />
                </Box>
            ) : (
                <List sx={{ pt: 0 }}>
                    {devices.map((device) => (
                        <ListItemButton
                            key={device.id}
                            selected={device.id === Number(currentDeviceId)}
                            onClick={() => handleDeviceClick(device.id)}
                            onMouseEnter={() => setHoveredDevice(device.id)}
                            onMouseLeave={() => setHoveredDevice(null)}
                            sx={{
                                position: 'relative',
                                pr: hoveredDevice === device.id ? 6 : 2,
                                transition: 'padding-right 0.2s ease-in-out',
                            }}
                        >
                            <ListItemText
                                primary={device.name}
                                secondary={`Location: ${device.location || 'Unknown'}`}
                                secondaryTypographyProps={{
                                    sx: { fontSize: 11, opacity: 0.7 }
                                }}
                            />
                            <Chip
                                label={device.is_online ? 'ON' : 'OFF'}
                                size="small"
                                className={device.is_online ? 'device-status-on' : 'device-status-off'}
                                sx={{
                                    opacity: hoveredDevice === device.id ? 0 : 1,
                                    transform: hoveredDevice === device.id ? 'translateX(-10px)' : 'translateX(0)',
                                    transition: 'all 0.2s ease-in-out',
                                }}
                            />
                            <IconButton
                                size="small"
                                onClick={(e) => handleDeviceSettings(e, device.id)}
                                sx={{
                                    position: 'absolute',
                                    right: 8,
                                    opacity: hoveredDevice === device.id ? 1 : 0,
                                    transform: hoveredDevice === device.id ? 'translateX(0)' : 'translateX(20px)',
                                    transition: 'all 0.25s ease-in-out',
                                    pointerEvents: hoveredDevice === device.id ? 'auto' : 'none',
                                    color: 'text.secondary',
                                    '&:hover': {
                                        color: 'primary.main',
                                        bgcolor: 'rgba(16, 185, 129, 0.1)',
                                    },
                                }}
                            >
                                <SettingsIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                        </ListItemButton>
                    ))}
                </List>
            )}

            <Button
                variant="contained"
                fullWidth
                startIcon={<AddCircleOutlineIcon />}
                sx={{
                    mt: 1.5,
                    bgcolor: '#10B981',
                    color: '#FFFFFF',
                    border: '2px solid #10B981',
                    '&:hover': {
                        bgcolor: 'transparent',
                        color: '#10B981',
                        border: '2px solid #10B981',
                    },
                }}
                onClick={() => setDeviceFormOpen(true)}
            >
                Add device
            </Button>

            <DeviceForm
                open={isDeviceFormOpen}
                onClose={() => setDeviceFormOpen(false)}
            />
        </Box>
    );
};
