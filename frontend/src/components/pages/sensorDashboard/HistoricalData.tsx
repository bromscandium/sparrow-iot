import {Box, Typography} from '@mui/material';
import type {SensorRead, SensorReading} from '@/interfaces';
import {
  StatGrid,
  TimeRangeToggle,
  TIME_RANGE_OPTIONS,
} from '@/components/ui';
import {
  ChartErrorBoundary,
  SensorLineChart,
} from '@/components/common'
import {getTrendColor, type TimeRange, type ChartStats, type HoveredPointData} from '@/helpers';
import {GridItem} from "@/components/ui/GridMapper";

interface HistoricalDataProps {
  sensor: SensorRead;
  timeRange: TimeRange;
  stats: ChartStats;
  chartData: SensorReading[];
  hoveredPoint: HoveredPointData | null;
  onTimeRangeChange: (e: React.MouseEvent<HTMLElement>, v: TimeRange | null) => void;
  onChartMouseMove: (e: React.MouseEvent<SVGSVGElement>) => void;
  onChartMouseLeave: () => void;
}

const DEFAULT_COLOR = '#3B82F6';

export const HistoricalData = ({
                                 sensor,
                                 timeRange,
                                 stats,
                                 chartData,
                                 hoveredPoint,
                                 onTimeRangeChange,
                                 onChartMouseMove,
                                 onChartMouseLeave,
                               }: HistoricalDataProps) => {
  const statsItems: GridItem[] = [
    {label: 'Average', value: `${stats.avg} ${sensor.unit}`},
    {label: 'Minimum', value: `${stats.min} ${sensor.unit}`},
    {label: 'Maximum', value: `${stats.max} ${sensor.unit}`},
    {
      label: 'Trend',
      value: `${parseFloat(stats.trend) > 0 ? '+' : ''}${stats.trend}%`,
      valueSx: {color: getTrendColor(parseFloat(stats.trend))},
    },
  ];

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
        <Typography variant="h6">Historical Data</Typography>
        <TimeRangeToggle
          value={timeRange}
          options={TIME_RANGE_OPTIONS}
          onChange={onTimeRangeChange}
        />
      </Box>

      <Box mb={1.5}>
        <StatGrid items={statsItems} columns={4} className="tech-spec-box"/>
      </Box>

      <ChartErrorBoundary>
        <SensorLineChart
          data={chartData}
          color={DEFAULT_COLOR}
          sensorId={sensor.id}
          unit={sensor.unit}
          minValue={sensor.min_value ?? 0}
          maxValue={sensor.max_value ?? 100}
          hoveredPoint={hoveredPoint}
          onMouseMove={onChartMouseMove}
          onMouseLeave={onChartMouseLeave}
        />
      </ChartErrorBoundary>
    </>
  );
};
