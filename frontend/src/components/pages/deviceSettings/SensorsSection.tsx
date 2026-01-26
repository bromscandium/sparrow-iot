import { Stack, Typography } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { SensorSettingsRow } from './SensorSettingsRow';

type SensorsSectionProps = {
    sensors: SensorRead[];
};

export function SensorsSection({
    sensors,
}: SensorsSectionProps) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Sensors
            </Typography>

            <Stack spacing={1.25} mb={3}>
                {sensors.map((sensor) => (
                    <SensorSettingsRow
                        key={sensor.id}
                        sensor={sensor}
                    />
                ))}
            </Stack>
        </>
    );
}
