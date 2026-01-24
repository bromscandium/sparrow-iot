export const statusColors = {
    critical: { color: '#EF4444', bg: '#FEE2E2' },
    warning: { color: '#F59E0B', bg: '#FEF3C7' },
    success: { color: '#10B981', bg: '#D1FAE5' },
    offline: { color: '#6B7280', bg: '#F3F4F6' },
} as const;

export type StatusType = keyof typeof statusColors;

export const getStatusColor = (status: StatusType) => statusColors[status];
