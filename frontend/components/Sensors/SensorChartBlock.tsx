'use client';

import React from 'react';
import {
    Card,
    CardContent,
    Box,
    Grid,
    Typography,
    ToggleButtonGroup,
    ToggleButton,
} from '@mui/material';
import type { Sensor, SensorReading } from '@/data/mockSensors';
import { iconMap } from './SensorIcons';

export type TimeRange = 'day' | 'week' | 'month' | 'year';

type Stats = {
    avg: string;
    min: string;
    max: string;
    trend: string;
};

type HoveredPoint = { x: number; y: number; value: number; time: string } | null;

type Props = {
    sensor: Sensor;
    timeRange: TimeRange;
    stats: Stats;
    chartData: SensorReading[];
    hoveredPoint: HoveredPoint;
    onTimeRangeChange: (e: React.MouseEvent<HTMLElement>, v: TimeRange | null) => void;
    onChartMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void;
    onChartMouseLeave: () => void;
};

export function SensorChartBlock({
                                     sensor,
                                     timeRange,
                                     stats,
                                     chartData,
                                     hoveredPoint,
                                     onTimeRangeChange,
                                     onChartMouseMove,
                                     onChartMouseLeave,
                                 }: Props) {
    return (
        <Card
            className="sensor-main-card"
            sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}
        >
            <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2.5, height: '100%' }}>
                <Box display="flex" gap={3} mb={2}>

                    <Box
                        sx={{
                            width: 180,
                            height: 180,
                            borderRadius: '50%',
                            background: `linear-gradient(135deg, ${sensor.color} 0%, ${sensor.color}dd 100%)`,
                            boxShadow: `0 20px 40px ${sensor.color}40`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            border: '8px solid rgba(255, 255, 255, 0.2)',
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                            {iconMap[sensor.icon]}
                            <Typography variant="h2" className="sensor-value">
                                {sensor.currentValue}
                            </Typography>
                            <Typography variant="h6" sx={{ color: '#FFFFFF', opacity: 0.9 }}>
                                {sensor.unit}
                            </Typography>
                        </Box>
                    </Box>

                    <Box flex={1}>
                        <Typography variant="h6" mb={1.5}>
                            Current Status
                        </Typography>
                        <Grid container spacing={1.5}>
                            <Grid size={6}>
                                <Box className="stat-card">
                                    <Typography variant="caption" color="text.secondary">
                                        Sensor Type
                                    </Typography>
                                    <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                                        {sensor.type}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={6}>
                                <Box className="stat-card">
                                    <Typography variant="caption" color="text.secondary">
                                        Unit
                                    </Typography>
                                    <Typography variant="h6">{sensor.unit}</Typography>
                                </Box>
                            </Grid>
                            <Grid size={6}>
                                <Box className="stat-card">
                                    <Typography variant="caption" color="text.secondary">
                                        Min Threshold
                                    </Typography>
                                    <Typography variant="h6">
                                        {sensor.minValue} {sensor.unit}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={6}>
                                <Box className="stat-card">
                                    <Typography variant="caption" color="text.secondary">
                                        Max Threshold
                                    </Typography>
                                    <Typography variant="h6">
                                        {sensor.maxValue} {sensor.unit}
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>

                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
                    <Typography variant="h6">Historical Data</Typography>
                    <ToggleButtonGroup
                        value={timeRange}
                        exclusive
                        onChange={onTimeRangeChange}
                        className="time-range-toggle"
                        size="small"
                    >
                        <ToggleButton value="day">Day</ToggleButton>
                        <ToggleButton value="week">Week</ToggleButton>
                        <ToggleButton value="month">Month</ToggleButton>
                        <ToggleButton value="year">Year</ToggleButton>
                    </ToggleButtonGroup>
                </Box>

                <Grid container spacing={1.5} mb={1.5}>
                    <Grid size={3}>
                        <Box className="tech-spec-box">
                            <Typography variant="caption" color="text.secondary">
                                Average
                            </Typography>
                            <Typography variant="h6">
                                {stats.avg} {sensor.unit}
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid size={3}>
                        <Box className="tech-spec-box">
                            <Typography variant="caption" color="text.secondary">
                                Minimum
                            </Typography>
                            <Typography variant="h6">
                                {stats.min} {sensor.unit}
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid size={3}>
                        <Box className="tech-spec-box">
                            <Typography variant="caption" color="text.secondary">
                                Maximum
                            </Typography>
                            <Typography variant="h6">
                                {stats.max} {sensor.unit}
                            </Typography>
                        </Box>
                    </Grid>
                    <Grid size={3}>
                        <Box className="tech-spec-box">
                            <Typography variant="caption" color="text.secondary">
                                Trend
                            </Typography>
                            <Typography
                                variant="h6"
                                sx={{
                                    color:
                                        parseFloat(stats.trend) > 0
                                            ? '#10B981'
                                            : parseFloat(stats.trend) < 0
                                                ? '#EF4444'
                                                : '#6B7280',
                                }}
                            >
                                {parseFloat(stats.trend) > 0 ? '+' : ''}
                                {stats.trend}%
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>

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
                        viewBox="0 0 800 300"
                        preserveAspectRatio="none"
                        style={{ display: 'block', cursor: 'crosshair' }}
                        onMouseMove={onChartMouseMove}
                        onMouseLeave={onChartMouseLeave}
                    >
                        <defs>
                            <linearGradient
                                id={`chartGradient-${sensor.id}`}
                                x1="0%"
                                y1="0%"
                                x2="0%"
                                y2="100%"
                            >
                                <stop offset="0%" stopColor={sensor.color} stopOpacity="0.3" />
                                <stop offset="100%" stopColor={sensor.color} stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <line
                                key={i}
                                x1="0"
                                y1={20 + i * 50}
                                x2="800"
                                y2={20 + i * 50}
                                stroke="#E5E7EB"
                                strokeWidth="1"
                                strokeDasharray="4"
                            />
                        ))}

                        <path
                            d={
                                chartData
                                    .map((point, index) => {
                                        const x = (index / (chartData.length - 1)) * 800;
                                        const y =
                                            280 -
                                            ((point.value - sensor.minValue) /
                                                (sensor.maxValue - sensor.minValue)) *
                                            240;
                                        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                                    })
                                    .join(' ') + ' L 800 300 L 0 300 Z'
                            }
                            fill={`url(#chartGradient-${sensor.id})`}
                            stroke="none"
                        />

                        <path
                            d={chartData
                                .map((point, index) => {
                                    const x = (index / (chartData.length - 1)) * 800;
                                    const y =
                                        280 -
                                        ((point.value - sensor.minValue) /
                                            (sensor.maxValue - sensor.minValue)) *
                                        240;
                                    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
                                })
                                .join(' ')}
                            fill="none"
                            stroke={sensor.color}
                            strokeWidth="3"
                        />

                        {hoveredPoint && (
                            <>
                                <line
                                    x1={hoveredPoint.x}
                                    y1="20"
                                    x2={hoveredPoint.x}
                                    y2="300"
                                    stroke={sensor.color}
                                    strokeWidth="2"
                                    strokeDasharray="4"
                                    opacity="0.5"
                                />
                                <circle
                                    cx={hoveredPoint.x}
                                    cy={hoveredPoint.y}
                                    r="6"
                                    fill={sensor.color}
                                    stroke="#FFFFFF"
                                    strokeWidth="3"
                                />
                            </>
                        )}
                    </svg>

                    {hoveredPoint && (
                        <Box
                            sx={{
                                position: 'absolute',
                                left: `${(hoveredPoint.x / 800) * 100}%`,
                                top: `${(hoveredPoint.y / 300) * 100}%`,
                                transform: 'translate(-50%, -120%)',
                                backgroundColor: '#1F2937',
                                color: '#FFFFFF',
                                padding: '8px 12px',
                                borderRadius: 2,
                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                pointerEvents: 'none',
                                whiteSpace: 'nowrap',
                                zIndex: 10,
                            }}
                        >
                            <Typography
                                variant="caption"
                                sx={{ fontWeight: 700, display: 'block', color: sensor.color }}
                            >
                                {hoveredPoint.value} {sensor.unit}
                            </Typography>
                            <Typography variant="caption" sx={{ fontSize: 10, opacity: 0.8 }}>
                                {hoveredPoint.time}
                            </Typography>
                        </Box>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
}
