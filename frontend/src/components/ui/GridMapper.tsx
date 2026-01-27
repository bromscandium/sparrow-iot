import { Grid, ToggleButton, ToggleButtonGroup } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import type { ReactNode } from 'react';
import type { TimeRange } from '@/helpers';
import { LabelValue } from './LabelValue';

export interface GridItem {
    label: string;
    value: string | ReactNode;
    valueSx?: SxProps<Theme>;
}

interface StatGridProps {
    items: GridItem[];
    columns?: number;
    className?: string;
    spacing?: number;
}

export const StatGrid = ({ items, columns = 4, className = 'stat-card', spacing = 1.5 }: StatGridProps) => (
    <Grid container spacing={spacing}>
        {items.map((item) => (
            <Grid key={item.label} size={12 / columns}>
                <LabelValue
                    className={className}
                    label={item.label}
                    value={item.value}
                    valueSx={item.valueSx}
                />
            </Grid>
        ))}
    </Grid>
);

export interface ToggleOption<T extends string = string> {
    value: T;
    label: string;
}

interface TimeRangeToggleProps<T extends string> {
    value: T;
    options: ToggleOption<T>[];
    onChange: (e: React.MouseEvent<HTMLElement>, v: T | null) => void;
    className?: string;
    activeColor?: string;
}

export const TimeRangeToggle = <T extends string>({
    value,
    options,
    onChange,
    className = 'time-range-toggle',
    activeColor,
}: TimeRangeToggleProps<T>) => (
    <ToggleButtonGroup
        value={value}
        exclusive
        onChange={onChange as (e: React.MouseEvent<HTMLElement>, v: string | null) => void}
        className={className}
        size="small"
    >
        {options.map((option) => (
            <ToggleButton
                key={option.value}
                value={option.value}
                sx={activeColor ? {
                    '&.Mui-selected': {
                        backgroundColor: `${activeColor} !important`,
                        boxShadow: `0 2px 8px ${activeColor}4D`,
                        '&:hover': {
                            backgroundColor: `${activeColor} !important`,
                            filter: 'brightness(0.9)',
                        },
                    },
                } : undefined}
            >
                {option.label}
            </ToggleButton>
        ))}
    </ToggleButtonGroup>
);

export const TIME_RANGE_OPTIONS: ToggleOption<TimeRange>[] = [
    { value: 'hour', label: 'Hour' },
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
    { value: 'year', label: 'Year' },
];
