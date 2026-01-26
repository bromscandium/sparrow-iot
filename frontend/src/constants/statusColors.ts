export const statusColors = {
    good: { color: '#10B981', bg: '#D1FAE5', light: '#ECFDF5' },
    warning: { color: '#3B82F6', bg: '#DBEAFE', light: '#EFF6FF' },
    critical: { color: '#EF4444', bg: '#FEE2E2', light: '#FEF2F2' },
    success: { color: '#10B981', bg: '#D1FAE5', light: '#ECFDF5' },
    offline: { color: '#6B7280', bg: '#F3F4F6', light: '#F9FAFB' },
    inactive: { color: '#9CA3AF', bg: '#E5E7EB', light: '#F3F4F6' },
} as const;

export const sidebarColors = {
    background: '#1a2332',
    paper: '#1f2937',
    text: '#F3F4F6',
    textSecondary: '#9CA3AF',
    divider: '#374151',
} as const;

export type StatusType = keyof typeof statusColors;

export type SensorStatus = 'good' | 'warning' | 'critical';

export const getStatusColor = (status: StatusType) => statusColors[status];

export const getSensorStatusColor = (status: string): typeof statusColors[SensorStatus] => {
    if (status in statusColors) {
        return statusColors[status as SensorStatus];
    }
    return statusColors.good;
};
