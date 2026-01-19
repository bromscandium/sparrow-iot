'use client';

import { CircularProgress, Typography } from '@mui/material';
import { CenteredScreen } from '@/components/common';

export const LoadingScreen = () => {
    return (
        <CenteredScreen>
            <CircularProgress color="primary" />
            <Typography variant="body2" color="text.secondary">
                Loading data...
            </Typography>
        </CenteredScreen>
    );
};
