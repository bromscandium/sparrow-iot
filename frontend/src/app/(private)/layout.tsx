'use client';

import { Box } from '@mui/material';
import {Sidebar} from '@/components/common/sidebar/Sidebar';

export default function PrivateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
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
