import {useMemo} from 'react';
import {Box, Typography} from '@mui/material';
import type {SensorRead, SensorReading} from '@/interfaces';
import {
  TimeRangeToggle,
  TIME_RANGE_OPTIONS,
} from '@/components/ui';
import {
  ChartErrorBoundary,
  SensorLineChart,
} from '@/components/common'
import {type TimeRange, type ChartStats, type HoveredPointData} from '@/helpers';
import {getSensorStatusColor} from '@/constants';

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
  const statusColor = getSensorStatusColor(sensor.status).color;

  const formatValue = (value: number) => {
    if (sensor.type === 'humidity') return Math.round(value);
    return value;
  };

  const statsItems = [
    {label: 'Average', value: `${formatValue(stats.avg)} ${sensor.unit}`},
    {label: 'Minimum', value: `${formatValue(stats.min)} ${sensor.unit}`},
    {label: 'Maximum', value: `${formatValue(stats.max)} ${sensor.unit}`},
  ];

  const { minValue, maxValue } = useMemo(() => {
    if (chartData.length === 0) return { minValue: 0, maxValue: 100 };
    const values = chartData.map(d => d.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = (max - min) * 0.1 || 10;
    return { minValue: min - padding, maxValue: max + padding };
  }, [chartData]);

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
        <Typography variant="h6">Historical Data</Typography>
        <TimeRangeToggle
          value={timeRange}
          options={TIME_RANGE_OPTIONS}
          onChange={onTimeRangeChange}
          activeColor={statusColor}
        />
      </Box>

      <Box mb={1.5} display="flex" gap={2} width="100%">
        {statsItems.map((item) => (
          <Box
            key={item.label}
            flex={1}
            sx={{
              p: 1.5,
              borderRadius: 2,
              backgroundColor: statusColor,
              color: '#FFFFFF',
            }}
          >
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              {item.label}
            </Typography>
            <Typography variant="h6" sx={{ color: '#FFFFFF' }}>{item.value}</Typography>
          </Box>
        ))}
      </Box>

      <ChartErrorBoundary>
        <SensorLineChart
          data={chartData}
          color={statusColor}
          sensorId={sensor.id}
          unit={sensor.unit}
          minValue={minValue}
          maxValue={maxValue}
          hoveredPoint={hoveredPoint}
          onMouseMove={onChartMouseMove}
          onMouseLeave={onChartMouseLeave}
        />
      </ChartErrorBoundary>
    </>
  );
};
