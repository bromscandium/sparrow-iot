'use client';
import { Box, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import Sidebar from '@/components/Layouts/Sidebar';

export default function PrivateLayout({
                                          children,
                                      }: {
    children: React.ReactNode;
}) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{ display: 'flex', bgcolor: 'background.default' }}>
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                    ml: { xs: 0, md: '280px' },
                    pt: { xs: 7, md: 0 },
                }}
            >
                {children}
            </Box>
        </Box>
    );
}
