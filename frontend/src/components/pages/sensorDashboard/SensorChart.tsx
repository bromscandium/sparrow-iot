import { memo } from 'react';
import { Card, CardContent } from '@mui/material';
import type { SensorSchema, SensorReading } from '@/interfaces';
import type { TimeRange, ChartStats, HoveredPointData } from '@/helpers';
import { CurrentStatus } from './CurrentStatus';
import { HistoricalData } from './HistoricalData';

interface SensorChartProps {
    sensor: SensorSchema;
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
}: SensorChartProps) => (
    <Card
        className="sensor-main-card"
        sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}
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
));

SensorChart.displayName = 'SensorChart';
