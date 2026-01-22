'use client';

import { useState, useEffect } from 'react';
import {
    Box,
    List,
    ListItemButton,
    ListItemText,
    Typography,
    Divider,
    Button,
    Chip,
    IconButton,
    Avatar,
    Stack,
    CircularProgress,
} from '@mui/material';
import Image from 'next/image';
import DevicesIcon from '@mui/icons-material/Devices';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import { useRouter, useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { logoutThunk } from '@/libs/redux/slices/auth';
import { fetchDevicesThunk } from '@/libs/redux/slices/devices';
import { DeviceForm } from '@/components/common/forms/DeviceForm';
import { Routes } from '@/constants';
import { AppDispatch, RootState } from '@/libs/redux/store';

interface SidebarContentProps {
    onNavigate?: () => void;
}

export const SidebarContent = ({ onNavigate }: SidebarContentProps) => {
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

    const handleProfileClick = () => {
        router.push(Routes.Profile.href);
        onNavigate?.();
    };

    const handleLogout = async () => {
        await dispatch(logoutThunk());
        router.push(Routes.Login.href);
        onNavigate?.();
    };

    return (
        <Box
            sx={{
                width: 280,
                height: '100%',
                bgcolor: 'background.default',
                color: 'text.primary',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Image
                    src="/icon.svg"
                    alt="Sparrow IoT"
                    width={32}
                    height={32}
                />
                <Box>
                    <Typography
                        className="sidebar-title"
                        sx={{ fontWeight: 700, fontSize: '1rem' }}
                    >
                        Sparrow IoT
                    </Typography>
                    <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary' }}
                    >
                        Smart devices hub
                    </Typography>
                </Box>
            </Box>

            <Divider sx={{ bgcolor: 'divider' }} />

            <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    sx={{ px: 2, py: 1.5, mb: 0.5 }}
                >
                    <DevicesIcon
                        fontSize="small"
                        sx={{ color: 'text.secondary' }}
                    />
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
                                    secondary={device.location}
                                />
                                <Chip
                                    label={device.is_online ? 'ON' : 'OFF'}
                                    size="small"
                                    className={
                                        device.is_online
                                            ? 'device-status-on'
                                            : 'device-status-off'
                                    }
                                    sx={{
                                        opacity: hoveredDevice === device.id ? 0 : 1,
                                        transform:
                                            hoveredDevice === device.id
                                                ? 'translateX(-10px)'
                                                : 'translateX(0)',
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
                                        transform:
                                            hoveredDevice === device.id
                                                ? 'translateX(0)'
                                                : 'translateX(20px)',
                                        transition: 'all 0.25s ease-in-out',
                                        pointerEvents:
                                            hoveredDevice === device.id ? 'auto' : 'none',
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
                    sx={{ mt: 1.5 }}
                    onClick={() => setDeviceFormOpen(true)}
                >
                    Add device
                </Button>

                <DeviceForm
                    open={isDeviceFormOpen}
                    onClose={() => setDeviceFormOpen(false)}
                />
            </Box>

            <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <ListItemButton onClick={handleProfileClick}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Avatar
                            sx={{
                                width: 28,
                                height: 28,
                                bgcolor: 'grey.900',
                            }}
                        >
                            <PersonRoundedIcon
                                fontSize="small"
                                sx={{ color: 'common.white' }}
                            />
                        </Avatar>
                        <ListItemText primary="Profile" />
                    </Stack>
                </ListItemButton>
                <ListItemButton onClick={handleLogout}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Avatar
                            sx={{
                                width: 28,
                                height: 28,
                                bgcolor: 'error.main',
                            }}
                        >
                            <LogoutRoundedIcon
                                fontSize="small"
                                sx={{ color: 'common.white' }}
                            />
                        </Avatar>
                        <ListItemText primary="Logout" />
                    </Stack>
                </ListItemButton>
            </Box>
        </Box>
    );
};
