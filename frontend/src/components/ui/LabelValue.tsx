import { Box, Typography, SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';
import {LabelValueVariant} from "@/types/labelValueVariant";

interface LabelValueProps {
    label: string;
    value: ReactNode;
    variant?: LabelValueVariant;
    className?: string;
    capitalize?: boolean;
    sx?: SxProps<Theme>;
    valueSx?: SxProps<Theme>;
}

const variantConfig = {
    stat: {
        labelVariant: 'caption' as const,
        valueVariant: 'h6' as const,
        defaultClass: 'stat-card',
    },
    info: {
        labelVariant: 'body2' as const,
        valueVariant: 'body2' as const,
        defaultClass: 'info-item',
    },
};

export const LabelValue = ({
    label,
    value,
    variant = 'stat',
    className,
    capitalize = false,
    sx,
    valueSx,
}: LabelValueProps) => {
    const config = variantConfig[variant];
    const combinedValueSx: SxProps<Theme> = {
        ...(variant === 'info' && { fontWeight: 600 }),
        ...(capitalize && { textTransform: 'capitalize' }),
        ...(typeof valueSx === 'object' ? valueSx : {}),
    };

    return (
        <Box className={className ?? config.defaultClass} sx={sx}>
            <Typography variant={config.labelVariant} color="text.secondary">
                {label}
            </Typography>
            {typeof value === 'string' || typeof value === 'number' ? (
                <Typography variant={config.valueVariant} sx={combinedValueSx}>
                    {value}
                </Typography>
            ) : (
                value
            )}
        </Box>
    );
};
