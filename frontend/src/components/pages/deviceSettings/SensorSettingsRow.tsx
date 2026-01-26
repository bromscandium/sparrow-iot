import { Box, Typography, Chip } from '@mui/material';
import type { SensorRead } from '@/interfaces';
import { getSensorStatusColor } from '@/constants';

type SensorSettingsRowProps = {
    sensor: SensorRead;
};

export function SensorSettingsRow({
    sensor
}: SensorSettingsRowProps) {
    const statusColor = getSensorStatusColor(sensor.status).color;
    return (
        <Box
            sx={{
                p: 1.25,
                borderRadius: 1.5,
                bgcolor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                opacity: sensor.enabled ? 1 : 0.6,
                '&:hover': {
                    bgcolor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                },
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                    <Typography variant="body2" fontWeight={600}>
                        {sensor.name || sensor.type}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {sensor.type} · {sensor.unit}
                    </Typography>
                </Box>

              <Chip
                label={sensor.status}
                size="small"
                sx={{
                  textTransform: 'uppercase',
                  fontSize: 10,
                  fontWeight: 600,
                  bgcolor: statusColor,
                  color: '#FFFFFF',
                }}
              />
            </Box>
        </Box>
    );
}
