'use client';

import { memo, useMemo } from 'react';
import { Box } from '@mui/material';
import { statusColors } from '@/constants';

interface MiniSparklineProps {
    data: number[];
    color: string;
    height?: number;
    inactive?: boolean;
    animated?: boolean;
}

export const MiniSparkline = memo(({
    data,
    color,
    height = 40,
    inactive = false,
    animated = true,
}: MiniSparklineProps) => {
    const displayColor = inactive ? statusColors.inactive.color : color;

    const { linePath, areaPath, viewBox, lastPoint } = useMemo(() => {
        if (data.length < 2) {
            return { linePath: '', areaPath: '', viewBox: '0 0 100 40', lastPoint: null };
        }

        const width = 100;
        const h = height;
        const padding = 4;

        const min = Math.min(...data);
        const max = Math.max(...data);
        const range = max - min || 1;

        const points = data.map((value, index) => {
            const x = (index / (data.length - 1)) * width;
            const y = h - padding - ((value - min) / range) * (h - padding * 2);
            return { x, y };
        });

        const linePoints = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
        const areaPoints = `${linePoints} L ${width} ${h} L 0 ${h} Z`;

        return {
            linePath: linePoints,
            areaPath: areaPoints,
            viewBox: `0 0 ${width} ${h}`,
            lastPoint: points[points.length - 1],
        };
    }, [data, height]);

    if (data.length < 2) {
        return (
            <Box
                sx={{
                    width: '100%',
                    height,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: inactive ? 0.5 : 1,
                }}
            >
                <svg width="100%" height={height} viewBox="0 0 100 40" preserveAspectRatio="none">
                    <line
                        x1="0"
                        y1="20"
                        x2="100"
                        y2="20"
                        stroke={displayColor}
                        strokeWidth="2"
                        strokeDasharray="4"
                        opacity="0.5"
                    />
                </svg>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                width: '100%',
                height,
                opacity: inactive ? 0.6 : 1,
                '@keyframes pulse': {
                    '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                    '50%': { opacity: 0.7, transform: 'scale(1.3)' },
                },
            }}
        >
            <svg
                width="100%"
                height="100%"
                viewBox={viewBox}
                preserveAspectRatio="none"
                style={{ overflow: 'visible' }}
            >
                <defs>
                    <linearGradient id={`sparkline-gradient-${color.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={displayColor} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={displayColor} stopOpacity="0.05" />
                    </linearGradient>
                </defs>
                <path
                    d={areaPath}
                    fill={`url(#sparkline-gradient-${color.replace('#', '')})`}
                    style={{
                        transition: animated ? 'all 0.5s ease-out' : 'none',
                    }}
                />
                <path
                    d={linePath}
                    fill="none"
                    stroke={displayColor}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                        transition: animated ? 'all 0.5s ease-out' : 'none',
                    }}
                />
                {lastPoint && !inactive && (
                    <circle
                        cx={lastPoint.x}
                        cy={lastPoint.y}
                        r={3}
                        fill={displayColor}
                        style={{
                            transition: animated ? 'all 0.5s ease-out' : 'none',
                            animation: animated ? 'pulse 2s infinite' : 'none',
                        }}
                    />
                )}
            </svg>
        </Box>
    );
});

MiniSparkline.displayName = 'MiniSparkline';
