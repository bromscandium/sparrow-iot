import { memo } from 'react';
import { Card, CardContent } from '@mui/material';
import type { SensorRead, SensorReading } from '@/interfaces';
import type { TimeRange, ChartStats, HoveredPointData } from '@/helpers';
import { CurrentStatus } from './CurrentStatus';
import { HistoricalData } from './HistoricalData';
import { getSensorStatusColor } from '@/constants';

interface SensorChartProps {
    sensor: SensorRead;
    timeRange: TimeRange;
    stats: ChartStats;
    chartData: SensorReading[];
    hoveredPoint: HoveredPointData | null;
    onTimeRangeChange: (e: React.MouseEvent<HTMLElement>, v: TimeRange | null) => void;
    onChartMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void;
    onChartMouseLeave: () => void;
}

export const SensorChart = memo(({
    sensor,
    timeRange,
    stats,
    chartData,
    hoveredPoint,
    onTimeRangeChange,
    onChartMouseMove,
    onChartMouseLeave,
}: SensorChartProps) => {
    const statusColor = getSensorStatusColor(sensor.status).color;

    return (
        <Card
            className="sensor-main-card no-hover"
            sx={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid #E5E7EB',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
                borderTop: `3px solid ${statusColor}`,
            }}
        >
            <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2.5, height: '100%' }}>
                <CurrentStatus sensor={sensor} />
                <HistoricalData
                    sensor={sensor}
                    timeRange={timeRange}
                    stats={stats}
                    chartData={chartData}
                    hoveredPoint={hoveredPoint}
                    onTimeRangeChange={onTimeRangeChange}
                    onChartMouseMove={onChartMouseMove}
                    onChartMouseLeave={onChartMouseLeave}
                />
            </CardContent>
        </Card>
    );
});

SensorChart.displayName = 'SensorChart';
