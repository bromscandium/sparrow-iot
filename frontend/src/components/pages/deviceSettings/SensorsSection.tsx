import { Box, Stack, Typography, Switch, Chip } from '@mui/material';
import type { SensorSchema } from '@/interfaces';

type SensorsSectionProps = {
    sensors: SensorSchema[];
    isDeviceOnline: boolean;
    onToggle: (sensorId: string, enabled: boolean) => void;
};

export function SensorsSection({ sensors, isDeviceOnline, onToggle }: SensorsSectionProps) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Sensors
            </Typography>

            <Stack spacing={1.25} mb={3}>
                <Typography variant="caption" color="text.secondary">
                    Enable or disable sensors for this device.
                </Typography>

                {sensors.map((sensor) => (
                    <Box
                        key={sensor.id}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            p: 1.25,
                            borderRadius: 1.5,
                            bgcolor: '#F9FAFB',
                            border: '1px solid #E5E7EB',
                            opacity: sensor.enabled ? 1 : 0.6,
                        }}
                    >
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                            <Typography variant="body2" fontWeight={600}>
                                {sensor.name}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ textTransform: 'capitalize' }}
                            >
                                {sensor.type} · {sensor.unit}
                            </Typography>
                        </Box>

                        <Stack direction="row" spacing={1} alignItems="center">
                            <Chip
                                label={sensor.status}
                                size="small"
                                className={`status-chip-${sensor.status}`}
                                sx={{
                                    textTransform: 'uppercase',
                                    fontSize: 10,
                                    opacity: isDeviceOnline ? 1 : 0.5,
                                }}
                            />
                            <Switch
                                checked={isDeviceOnline ? sensor.enabled : false}
                                disabled={!isDeviceOnline}
                                onChange={(e) => onToggle(sensor.id, e.target.checked)}
                            />
                        </Stack>
                    </Box>
                ))}
            </Stack>
        </>
    );
}
