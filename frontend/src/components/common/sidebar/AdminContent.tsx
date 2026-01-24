'use client';

import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import DevicesIcon from '@mui/icons-material/Devices';
import { useRouter, usePathname } from 'next/navigation';
import { Routes } from '@/constants';

interface AdminContentProps {
    onNavigate?: () => void;
}

const adminMenuItems = [
    { label: 'Dashboard', href: Routes.Admin.Home.href, icon: DashboardIcon },
    { label: 'Users', href: Routes.Admin.Users.href, icon: PeopleIcon },
    { label: 'Devices', href: Routes.Admin.Devices.href, icon: DevicesIcon },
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
            <List sx={{ pt: 0 }}>
                {adminMenuItems.map((item) => {
                    const isActive = pathname === item.href ||
                        (item.href !== Routes.Admin.Home.href && pathname.startsWith(item.href));
                    return (
                        <ListItemButton
                            key={item.href}
                            selected={isActive}
                            onClick={() => handleNavigate(item.href)}
                            sx={{
                                borderRadius: 1,
                                mb: 0.5,
                                '&.Mui-selected': {
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                    '&:hover': { bgcolor: 'primary.dark' },
                                    '& .MuiListItemIcon-root': { color: 'primary.contrastText' },
                                },
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>
                                <item.icon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    );
                })}
            </List>
        </Box>
    );
};
