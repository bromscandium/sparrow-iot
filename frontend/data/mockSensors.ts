export interface SensorReading {
    timestamp: string;
    value: number;
}

export interface ActivityEvent {
    id: string;
    type: 'alert' | 'normal' | 'info' | 'warning';
    title: string;
    description: string;
    timestamp: string;
    severity: 'high' | 'medium' | 'low' | 'info';
    icon: string;
    color: string;
}

export interface Sensor {
    id: string;
    name: string;
    type: 'temperature' | 'humidity' | 'light' | 'pressure';
    unit: string;
    currentValue: number;
    status: 'normal' | 'warning' | 'critical';
    minValue: number;
    maxValue: number;
    icon: string;
    color: string;
    history: SensorReading[];
    recentActivity: ActivityEvent[];
    enabled: boolean;
}

function generateHistory(baseValue: number, variance: number, days: number): SensorReading[] {
    const history: SensorReading[] = [];
    const now = new Date();

    for (let i = days * 24; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
        const randomVariance = (Math.random() - 0.5) * variance;
        const value = parseFloat((baseValue + randomVariance).toFixed(2));

        history.push({
            timestamp: timestamp.toISOString(),
            value: value
        });
    }

    return history;
}

function generateRecentActivity(sensorType: string, sensorId: string): ActivityEvent[] {
    const now = new Date();

    const activities: ActivityEvent[] = [
        {
            id: `${sensorId}-activity-1`,
            type: 'alert',
            title: 'Threshold Alert',
            description: 'Value exceeded maximum threshold',
            timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
            severity: 'high',
            icon: 'alert',
            color: '#F59E0B'
        },
        {
            id: `${sensorId}-activity-2`,
            type: 'normal',
            title: 'Normal Reading',
            description: 'Sensor readings within normal range',
            timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
            severity: 'info',
            icon: 'check',
            color: '#10B981'
        },
        {
            id: `${sensorId}-activity-3`,
            type: 'info',
            title: 'Sensor Updated',
            description: 'Firmware updated to latest version',
            timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
            severity: 'info',
            icon: 'info',
            color: '#3B82F6'
        },
        {
            id: `${sensorId}-activity-4`,
            type: 'warning',
            title: 'Connection Lost',
            description: 'Temporary connection interruption detected',
            timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
            severity: 'medium',
            icon: 'warning',
            color: '#F59E0B'
        },
        {
            id: `${sensorId}-activity-5`,
            type: 'normal',
            title: 'Calibration Complete',
            description: 'Sensor calibration successful',
            timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
            severity: 'info',
            icon: 'check',
            color: '#10B981'
        }
    ];

    return activities;
}

export const mockSensors: Sensor[] = [
    {
        id: 'temp-01',
        name: 'Temperature Sensor',
        type: 'temperature',
        unit: '°C',
        currentValue: 22.5,
        status: 'normal',
        minValue: 18,
        maxValue: 28,
        icon: 'thermostat',
        color: '#FF6B6B',
        history: generateHistory(22, 5, 365),
        recentActivity: generateRecentActivity('temperature', 'temp-01'),
        enabled: true,
    },
    {
        id: 'humid-01',
        name: 'Humidity Sensor',
        type: 'humidity',
        unit: '%',
        currentValue: 65,
        status: 'normal',
        minValue: 40,
        maxValue: 80,
        icon: 'water_drop',
        color: '#4ECDC4',
        history: generateHistory(65, 15, 365),
        recentActivity: generateRecentActivity('humidity', 'humid-01'),
        enabled: true,
    },
    {
        id: 'light-01',
        name: 'Light Sensor',
        type: 'light',
        unit: 'lux',
        currentValue: 450,
        status: 'normal',
        minValue: 0,
        maxValue: 1000,
        icon: 'light_mode',
        color: '#FFD93D',
        history: generateHistory(450, 200, 365),
        recentActivity: generateRecentActivity('light', 'light-01'),
        enabled: true,
    },
    {
        id: 'press-01',
        name: 'Pressure Sensor',
        type: 'pressure',
        unit: 'hPa',
        currentValue: 1013,
        status: 'normal',
        minValue: 980,
        maxValue: 1040,
        icon: 'compress',
        color: '#95E1D3',
        history: generateHistory(1013, 30, 365),
        recentActivity: generateRecentActivity('pressure', 'press-01'),
        enabled: true,
    }
];

// Helper function to get relative time string
export function getRelativeTime(timestamp: string): string {
    const now = new Date();
    const date = new Date(timestamp);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 30) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString();
}


export function getSeverityStyles(severity: 'high' | 'medium' | 'low' | 'info') {
    switch (severity) {
        case 'high':
            return {
                backgroundColor: '#FEE2E2',
                color: '#991B1B',
                label: 'HIGH'
            };
        case 'medium':
            return {
                backgroundColor: '#FEF3C7',
                color: '#92400E',
                label: 'MEDIUM'
            };
        case 'low':
            return {
                backgroundColor: '#DBEAFE',
                color: '#1E40AF',
                label: 'LOW'
            };
        case 'info':
            return {
                backgroundColor: '#D1FAE5',
                color: '#065F46',
                label: 'OK'
            };
    }
}