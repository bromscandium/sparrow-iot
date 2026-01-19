'use client';

import { Box } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { sidebarTheme } from '@/styles/theme';
import { SidebarContent } from './SidebarContent';

export const DesktopSidebar = () => {
    return (
        <ThemeProvider theme={sidebarTheme}>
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
                <SidebarContent />
            </Box>
        </ThemeProvider>
    );
};
