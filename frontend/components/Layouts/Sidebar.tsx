'use client';

import { useState } from 'react';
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
    Drawer,
    useMediaQuery,
    Avatar,
    Stack,
} from '@mui/material';
import { ThemeProvider, useTheme } from '@mui/material/styles';
import DevicesIcon from '@mui/icons-material/Devices';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import SensorsIcon from '@mui/icons-material/Sensors';
import MenuIcon from '@mui/icons-material/Menu';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import { useRouter, useParams } from 'next/navigation';
import { mockDevices } from '@/data/mockDevices';
import { sidebarTheme } from '@/styles/theme';
import { DeviceForm } from '@/components/Forms/DeviceForm';

export default function Sidebar() {
    const router = useRouter();
    const params = useParams();
    const currentDeviceId = params?.id as string;

    const [hoveredDevice, setHoveredDevice] = useState<string | null>(null);
    const [isDeviceFormOpen, setDeviceFormOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const handleDeviceClick = (deviceId: string) => {
        router.push(`/devices/${deviceId}`);
        if (isMobile) setMobileOpen(false);
    };

    const handleDeviceSettings = (e: React.MouseEvent, deviceId: string) => {
        e.stopPropagation();
        router.push(`/devices/${deviceId}/settings`);
        if (isMobile) setMobileOpen(false);
    };

    const handleProfileClick = () => {
        router.push('/profile');
        if (isMobile) setMobileOpen(false);
    };

    const sidebarContent = (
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
                <Avatar
                    sx={{
                        width: 32,
                        height: 32,
                        bgcolor: 'primary.main',
                        fontSize: 20,
                    }}
                >

                    <SensorsIcon fontSize="small" />
                </Avatar>
                <Box>
                    <Typography
                        className="sidebar-title"
                        sx={{ fontWeight: 700, fontSize: '1rem' }}
                    >
                        Caprive Portal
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

                <List sx={{ pt: 0 }}>
                    {mockDevices.map((device) => (
                        <ListItemButton
                            key={device.id}
                            selected={device.id === currentDeviceId}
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
                                primaryTypographyProps={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                }}
                                secondaryTypographyProps={{
                                    fontSize: 12,
                                }}
                            />
                            <Chip
                                label={device.isOnline ? 'ON' : 'OFF'}
                                size="small"
                                className={
                                    device.isOnline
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
                        <ListItemText
                            primary="Profile"
                            primaryTypographyProps={{
                                fontSize: 14,
                                fontWeight: 500,
                            }}
                        />
                    </Stack>
                </ListItemButton>
            </Box>
        </Box>
    );

    return (
        <ThemeProvider theme={sidebarTheme}>

            {!isMobile && (
                <Box
                    sx={{
                        width: 280,
                        height: '100vh',
                        position: 'fixed',
                        left: 0,
                        top: 0,
                        zIndex: (t) => t.zIndex.drawer,
                    }}
                >
                    {sidebarContent}
                </Box>
            )}

            {isMobile && (
                <>
                    <Box
                        sx={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: 56,
                            bgcolor: 'background.default',
                            borderBottom: 1,
                            borderColor: 'divider',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            px: 1.5,
                            zIndex: (t) => t.zIndex.appBar,
                        }}
                    >
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar
                                sx={{
                                    width: 28,
                                    height: 28,
                                    bgcolor: 'primary.main',
                                }}
                            >
                                <SensorsIcon fontSize="small" />
                            </Avatar>
                            <Typography
                                variant="subtitle1"
                                sx={{ fontWeight: 600, fontSize: '0.95rem' }}
                            >
                                Caprive Portal
                            </Typography>
                        </Stack>
                        <IconButton
                            edge="end"
                            onClick={() => setMobileOpen(true)}
                            aria-label="open navigation"
                        >
                            <MenuIcon />
                        </IconButton>
                    </Box>

                    <Drawer
                        anchor="left"
                        open={mobileOpen}
                        onClose={() => setMobileOpen(false)}
                        PaperProps={{
                            sx: { width: 280 },
                        }}
                    >
                        {sidebarContent}
                    </Drawer>
                </>
            )}
        </ThemeProvider>
    );
}
