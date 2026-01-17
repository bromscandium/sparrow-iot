'use client';

import { Box, CircularProgress, Typography } from '@mui/material';

export function LoadingScreen() {
    return (
        <Box
            sx={{
                minHeight: '70vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
            }}
        >
            <CircularProgress color="primary" />
            <Typography variant="body2" color="text.secondary">
                Loading data...
            </Typography>
        </Box>
    );
}
