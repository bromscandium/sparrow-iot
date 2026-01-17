'use client';

import { Box, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

type ErrorScreenProps = {
    title?: string;
    description?: string;
    onRetry?: () => void;
};

export function ErrorScreen({
                                title = 'Something went wrong',
                                description = 'We could not load this page right now. Please try again.',
                                onRetry,
                            }: ErrorScreenProps) {
    return (
        <Box
            sx={{
                minHeight: '70vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 2,
                px: 2,
            }}
        >
            <Box
                sx={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    bgcolor: '#FEE2E2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 1,
                }}
            >
                <ErrorOutlineIcon sx={{ fontSize: 40, color: '#B91C1C' }} />
            </Box>

            <Typography variant="h6" fontWeight={700}>
                {title}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
                {description}
            </Typography>

            {onRetry && (
                <Button variant="contained" sx={{ mt: 1 }} onClick={onRetry}>
                    Try again
                </Button>
            )}
        </Box>
    );
}
