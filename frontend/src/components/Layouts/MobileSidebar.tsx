'use client';

import { useState } from 'react';
import {
    Box,
    Typography,
    IconButton,
    Drawer,
    Avatar,
    Stack,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import SensorsIcon from '@mui/icons-material/Sensors';
import MenuIcon from '@mui/icons-material/Menu';
import { sidebarTheme } from '@/styles/theme';
import { SidebarContent } from './SidebarContent';

export const MobileSidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleClose = () => setMobileOpen(false);

    return (
        <ThemeProvider theme={sidebarTheme}>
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
                        Sparrow IoT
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
                onClose={handleClose}
                PaperProps={{
                    sx: { width: 280 },
                }}
            >
                <SidebarContent onNavigate={handleClose} />
            </Drawer>
        </ThemeProvider>
    );
};
