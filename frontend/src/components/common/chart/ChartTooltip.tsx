import { memo } from 'react';
import { Box, Typography } from '@mui/material';

interface ChartTooltipProps {
    active?: boolean;
    payload?: Array<{ value: number; payload: { hour: string } }>;
}

export const ChartTooltip = memo(({ active, payload }: ChartTooltipProps) => {
    if (!active || !payload?.length) return null;

    const value = payload[0].value;
    const hour = payload[0].payload.hour;

    return (
        <Box
            sx={{
                bgcolor: 'rgba(0, 0, 0, 0.9)',
                color: 'white',
                p: 1.5,
                borderRadius: 2,
                fontSize: 12,
                boxShadow: 3,
                minWidth: 80,
                textAlign: 'center',
            }}
        >
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
                {value.toFixed(1)}
            </Typography>
            <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
                {hour}
            </Typography>
        </Box>
    );
});

ChartTooltip.displayName = 'ChartTooltip';
