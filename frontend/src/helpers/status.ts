import type { SensorSchema } from '@/interfaces';
import { statusColors } from '@/constants';

export interface StatusMessage {
    title: string;
    subtitle: string;
    icon: string;
    color: string;
    bgColor: string;
}

export const getDeviceStatusMessage = (
    isConnected: boolean,
    sensors: SensorSchema[]
): StatusMessage => {
    if (!isConnected) {
        return {
            title: 'Device Not Connected',
            subtitle: 'YOUR ARDUINO IS NOT CONNECTED',
            icon: 'error_outline',
            color: statusColors.offline.color,
            bgColor: statusColors.offline.bg,
        };
    }

    const criticalSensors = sensors.filter((s) => s.status === 'critical');
    const warningSensors = sensors.filter((s) => s.status === 'warning');

    if (criticalSensors.length > 0) {
        return {
            title: 'Critical Situation!',
            subtitle: 'Fire detected! Check your home immediately',
            icon: 'local_fire_department',
            color: statusColors.critical.color,
            bgColor: statusColors.critical.bg,
        };
    }

    if (warningSensors.length > 0) {
        return {
            title: 'Attention Required',
            subtitle: `${warningSensors.length} sensor(s) showing deviation from normal`,
            icon: 'warning',
            color: statusColors.warning.color,
            bgColor: statusColors.warning.bg,
        };
    }

    return {
        title: 'Everything is Safe',
        subtitle: 'All systems operating normally',
        icon: 'check_circle',
        color: statusColors.success.color,
        bgColor: statusColors.success.bg,
    };
};

export const getTrendColor = (trend: number): string => {
    if (trend > 0) return statusColors.success.color;
    if (trend < 0) return statusColors.critical.color;
    return statusColors.offline.color;
};
