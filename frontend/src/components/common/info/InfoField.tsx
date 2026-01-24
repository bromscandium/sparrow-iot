'use client';

import { ReactNode } from 'react';
import { Typography, Grid, SxProps, Theme } from '@mui/material';

interface InfoFieldProps {
    label: string;
    value: ReactNode;
    xs?: number;
    sm?: number;
    md?: number;
    sx?: SxProps<Theme>;
}

export const InfoField = ({ label, value, xs = 12, sm = 6, md, sx }: InfoFieldProps) => {
    return (
        <Grid size={{ xs, sm, md }} sx={sx}>
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>
            <Typography fontWeight={500}>{value}</Typography>
        </Grid>
    );
};
