'use client';

import { useState } from 'react';
import {
    Box,
    ListItemButton,
    ListItemText,
    Typography,
    Divider,
    Avatar,
    Stack,
} from '@mui/material';
import Image from 'next/image';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import { useRouter, usePathname } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { logoutThunk } from '@/libs/redux/slices/auth';
import { Routes } from '@/constants';
import { AppDispatch } from '@/libs/redux/store';
import { UserContent } from './UserContent';
import { AdminContent } from './AdminContent';
import { NotificationsModal } from '@/components/common/notifications';

interface SidebarContentProps {
    onNavigate?: () => void;
}

export const SidebarContent = ({ onNavigate }: SidebarContentProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const dispatch = useDispatch<AppDispatch>();
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    const isAdminRoute = pathname.startsWith('/admin');

    const handleProfileClick = () => {
        router.push(isAdminRoute ? Routes.Admin.Profile.href : Routes.Profile.href);
        onNavigate?.();
    };

    const handleLogout = async () => {
        await dispatch(logoutThunk());
        router.push(Routes.Login.href);
        onNavigate?.();
    };

    const handleLogoClick = () => {
        router.push(isAdminRoute ? Routes.Admin.Home.href : Routes.Home.href);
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
            <Box
                onClick={handleLogoClick}
                sx={{
                    p: 3,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'action.hover' },
                    transition: 'background-color 0.2s',
                }}
            >
                <Image src="/icon.svg" alt="Sparrow IoT" width={32} height={32} />
                <Box>
                    <Typography className="sidebar-title" sx={{ fontWeight: 700, fontSize: '1rem' }}>
                        Sparrow IoT
                    </Typography>
                    <Typography
                        variant="caption"
                        sx={{
                            color: isAdminRoute ? 'warning.main' : 'text.secondary',
                            fontWeight: isAdminRoute ? 600 : 400,
                        }}
                    >
                        {isAdminRoute ? 'Admin Panel' : 'Smart devices hub'}
                    </Typography>
                </Box>
            </Box>

            <Divider sx={{ bgcolor: 'divider' }} />

            {isAdminRoute ? (
                <AdminContent onNavigate={onNavigate} />
            ) : (
                <UserContent onNavigate={onNavigate} />
            )}

            <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <ListItemButton onClick={handleProfileClick}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: 'grey.900' }}>
                            <PersonRoundedIcon fontSize="small" sx={{ color: 'common.white' }} />
                        </Avatar>
                        <ListItemText primary="Profile" />
                    </Stack>
                </ListItemButton>
                <ListItemButton onClick={() => setNotificationsOpen(true)}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: 'success.main' }}>
                            <NotificationsRoundedIcon fontSize="small" sx={{ color: 'common.white' }} />
                        </Avatar>
                        <ListItemText primary="Notifications" />
                    </Stack>
                </ListItemButton>
                <ListItemButton onClick={handleLogout}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: 'error.main' }}>
                            <LogoutRoundedIcon fontSize="small" sx={{ color: 'common.white' }} />
                        </Avatar>
                        <ListItemText primary="Logout" />
                    </Stack>
                </ListItemButton>
            </Box>

            <NotificationsModal
                open={notificationsOpen}
                onClose={() => setNotificationsOpen(false)}
            />
        </Box>
    );
};
