import { Stack, Typography } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { SensorSettingsRow } from './SensorSettingsRow';

type SensorsSectionProps = {
    sensors: SensorRead[];
    isDeviceOnline: boolean;
    onToggle: (sensorId: number, enabled: boolean) => void;
    onMinMaxChange: (sensorId: number, minValue: number | null, maxValue: number | null) => void;
};

export function SensorsSection({
    sensors,
    isDeviceOnline,
    onToggle,
    onMinMaxChange,
}: SensorsSectionProps) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Sensors
            </Typography>

            <Stack spacing={1.25} mb={3}>
                <Typography variant="caption" color="text.secondary">
                    Enable or disable sensors and configure their thresholds.
                </Typography>

                {sensors.map((sensor) => (
                    <SensorSettingsRow
                        key={sensor.id}
                        sensor={sensor}
                        isDeviceOnline={isDeviceOnline}
                        onToggle={onToggle}
                        onMinMaxChange={onMinMaxChange}
                    />
                ))}
            </Stack>
        </>
    );
}
