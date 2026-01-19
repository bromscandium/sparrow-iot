'use client';

import { CircularProgress, Typography } from '@mui/material';
import { CenteredLayout } from '@/components/Common';

export const LoadingScreen = () => {
    return (
        <CenteredLayout>
            <CircularProgress color="primary" />
            <Typography variant="body2" color="text.secondary">
                Loading data...
            </Typography>
        </CenteredLayout>
    );
};
