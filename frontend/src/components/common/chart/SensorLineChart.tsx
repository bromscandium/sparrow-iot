import { memo, useMemo, useCallback } from 'react';
import { Box, Typography } from '@mui/material';
import type { SensorReading } from '@/interfaces';
import type { HoveredPointData } from '@/helpers';

interface SensorLineChartProps {
    data: SensorReading[];
    color: string;
    sensorId: number | string;
    unit: string;
    minValue: number;
    maxValue: number;
    hoveredPoint: HoveredPointData | null;
    onMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void;
    onMouseLeave: () => void;
}

const CHART_WIDTH = 800;
const CHART_HEIGHT = 300;
const CHART_PADDING_TOP = 20;
const CHART_CONTENT_HEIGHT = 240;
const GRID_LINES = 6;

export const SensorLineChart = memo(({
    data,
    color,
    sensorId,
    unit,
    minValue,
    maxValue,
    hoveredPoint,
    onMouseMove,
    onMouseLeave,
}: SensorLineChartProps) => {
    const calculateY = useCallback((value: number): number => {
        return CHART_HEIGHT - CHART_PADDING_TOP -
            ((value - minValue) / (maxValue - minValue)) * CHART_CONTENT_HEIGHT;
    }, [minValue, maxValue]);

    const { linePath, areaPath } = useMemo(() => {
        if (data.length === 0) return { linePath: '', areaPath: '' };

        const points = data.map((point, index) => {
            const x = (index / (data.length - 1)) * CHART_WIDTH;
            const y = calculateY(point.value);
            return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
        }).join(' ');

        return {
            linePath: points,
            areaPath: `${points} L ${CHART_WIDTH} ${CHART_HEIGHT} L 0 ${CHART_HEIGHT} Z`,
        };
    }, [data, calculateY]);

    const gridLines = useMemo(() =>
        Array.from({ length: GRID_LINES }, (_, i) => (
            <line
                key={i}
                x1="0"
                y1={CHART_PADDING_TOP + i * 50}
                x2={CHART_WIDTH}
                y2={CHART_PADDING_TOP + i * 50}
                stroke="#E5E7EB"
                strokeWidth="3"
                strokeDasharray="4"
            />
        )), []);

    return (
        <Box
            sx={{
                flex: 1,
                minHeight: 0,
                height: '100%',
                width: '100%',
                backgroundColor: '#FAFBFC',
                borderRadius: 2,
                border: '1px solid #E5E7EB',
                p: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
            }}
        >
            <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                preserveAspectRatio="none"
                style={{ display: 'block', cursor: 'crosshair' }}
                onMouseMove={onMouseMove}
                onMouseLeave={onMouseLeave}
            >
                <defs>
                    <linearGradient
                        id={`chartGradient-${sensorId}`}
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>

                {gridLines}

                <path
                    d={areaPath}
                    fill={`url(#chartGradient-${sensorId})`}
                    stroke="none"
                    style={{ transition: 'd 0.5s ease-out, fill 0.3s ease' }}
                />

                <path
                    d={linePath}
                    fill="none"
                    stroke={color}
                    strokeWidth="3"
                    style={{ transition: 'd 0.5s ease-out, stroke 0.3s ease' }}
                />

                {hoveredPoint && Number.isFinite(hoveredPoint.x) && Number.isFinite(hoveredPoint.y) && (
                    <circle
                        cx={hoveredPoint.x}
                        cy={hoveredPoint.y}
                        r="6"
                        fill={color}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        style={{ transition: 'cx 0.05s ease-out, cy 0.05s ease-out' }}
                    />
                )}
            </svg>

            {hoveredPoint && Number.isFinite(hoveredPoint.x) && Number.isFinite(hoveredPoint.y) && (
                <Box
                    sx={{
                        position: 'absolute',
                        left: `${(hoveredPoint.x / CHART_WIDTH) * 100}%`,
                        top: `${(hoveredPoint.y / CHART_HEIGHT) * 100}%`,
                        transform: 'translate(-50%, -120%)',
                        backgroundColor: color,
                        color: '#FFFFFF',
                        padding: '8px 12px',
                        borderRadius: 2,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        pointerEvents: 'none',
                        whiteSpace: 'nowrap',
                        zIndex: 10,
                        transition: 'left 0.05s ease-out, top 0.05s ease-out',
                    }}
                >
                    <Typography
                        variant="caption"
                        sx={{ fontWeight: 700, display: 'block', color: '#FFFFFF' }}
                    >
                        {hoveredPoint.value} {unit}
                    </Typography>
                    <Typography variant="caption" sx={{ fontSize: 10, opacity: 0.8, color: '#FFFFFF' }}>
                        {hoveredPoint.time}
                    </Typography>
                </Box>
            )}
        </Box>
    );
});

SensorLineChart.displayName = 'SensorLineChart';
