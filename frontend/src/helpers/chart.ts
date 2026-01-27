import type { SensorReading } from '@/interfaces';

export type TimeRange = 'hour' | 'day' | 'week' | 'month' | 'year';

export interface ChartStats {
    avg: string;
    min: string;
    max: string;
    trend: string;
}

const TIME_RANGE_CONFIG: Record<TimeRange, { hoursBack: number; step: number }> = {
    hour: { hoursBack: 1, step: 1 },
    day: { hoursBack: 24, step: 1 },
    week: { hoursBack: 24 * 7, step: 3 },
    month: { hoursBack: 24 * 30, step: 12 },
    year: { hoursBack: 24 * 365, step: 72 },
};

export const filterChartData = (history: SensorReading[], timeRange: TimeRange): SensorReading[] => {
    const { hoursBack, step } = TIME_RANGE_CONFIG[timeRange];
    return history.slice(-hoursBack).filter((_, i) => i % step === 0);
};

export const calculateChartStats = (data: SensorReading[]): ChartStats => {
    const values = data.map((r) => r.value);
    if (!values.length) {
        return { avg: '0', min: '0', max: '0', trend: '0' };
    }

    const avg = (values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(2);
    const min = Math.min(...values).toFixed(2);
    const max = Math.max(...values).toFixed(2);
    const trend = values[values.length - 1] - values[0];
    const trendPercent = ((trend / values[0]) * 100).toFixed(1);

    return { avg, min, max, trend: trendPercent };
};

export const formatChartTime = (timestamp: string, timeRange: TimeRange): string => {
    const date = new Date(timestamp);
    switch (timeRange) {
        case 'hour':
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        case 'day':
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        case 'week':
            return date.toLocaleDateString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
        case 'month':
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        case 'year':
            return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        default:
            return date.toLocaleString();
    }
};

export interface HoveredPointData {
    x: number;
    y: number;
    value: number;
    time: string;
}

const CHART_WIDTH = 800;
const CHART_HEIGHT = 280;
const CHART_CONTENT_HEIGHT = 240;

export const calculateHoveredPoint = (
    e: React.MouseEvent<SVGSVGElement>,
    chartData: SensorReading[],
    minValue: number,
    maxValue: number,
    timeRange: TimeRange
): HoveredPointData | null => {
    if (chartData.length < 2) return null;

    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0) return null;

    const relativeX = (e.clientX - rect.left) / rect.width;
    const index = Math.round(relativeX * (chartData.length - 1));

    if (index < 0 || index >= chartData.length) return null;

    const point = chartData[index];
    const range = maxValue - minValue;

    const svgX = (index / (chartData.length - 1)) * CHART_WIDTH;
    const svgY = range === 0
        ? CHART_HEIGHT / 2
        : CHART_HEIGHT - ((point.value - minValue) / range) * CHART_CONTENT_HEIGHT;

    if (!Number.isFinite(svgX) || !Number.isFinite(svgY)) return null;

    return {
        x: svgX,
        y: svgY,
        value: point.value,
        time: formatChartTime(point.timestamp, timeRange),
    };
};
