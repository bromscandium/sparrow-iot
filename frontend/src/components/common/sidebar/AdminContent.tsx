'use client';

import {
    Box,
    List,
    ListItemButton,
    ListItemText,
    Typography,
    Stack,
} from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useRouter, usePathname } from 'next/navigation';
import { Routes } from '@/constants';

interface AdminContentProps {
    onNavigate?: () => void;
}

const adminMenuItems = [
    { label: 'Dashboard', href: Routes.Admin.Home.href },
    { label: 'Users', href: Routes.Admin.Users.href },
    { label: 'Devices', href: Routes.Admin.Devices.href },
];

export const AdminContent = ({ onNavigate }: AdminContentProps) => {
    const router = useRouter();
    const pathname = usePathname();

    const handleNavigate = (href: string) => {
        router.push(href);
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
                <AdminPanelSettingsIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                <Typography
                    className="sidebar-section-title"
                    sx={{ fontSize: 13, fontWeight: 600 }}
                >
                    Admin Panel
                </Typography>
            </Stack>

            <List sx={{ pt: 0 }}>
                {adminMenuItems.map((item) => {
                    const isActive = pathname === item.href ||
                        (item.href !== Routes.Admin.Home.href && pathname.startsWith(item.href));
                    return (
                        <ListItemButton
                            key={item.href}
                            selected={isActive}
                            onClick={() => handleNavigate(item.href)}
                        >
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    );
                })}
            </List>
        </Box>
    );
};
