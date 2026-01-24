import { useState } from 'react';
import {
    Box,
    Typography,
    Switch,
    Chip,
    IconButton,
    TextField,
    Stack,
    Collapse,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import type { SensorRead } from '@/interfaces';

type SensorSettingsRowProps = {
    sensor: SensorRead;
    isDeviceOnline: boolean;
    onToggle: (sensorId: number, enabled: boolean) => void;
    onMinMaxChange: (sensorId: number, minValue: number | null, maxValue: number | null) => void;
};

export function SensorSettingsRow({
    sensor,
    isDeviceOnline,
    onToggle,
    onMinMaxChange,
}: SensorSettingsRowProps) {
    const [expanded, setExpanded] = useState(false);
    const [minValue, setMinValue] = useState(sensor.min_value?.toString() ?? '');
    const [maxValue, setMaxValue] = useState(sensor.max_value?.toString() ?? '');

    const handleMinChange = (value: string) => {
        setMinValue(value);
        const numValue = value === '' ? null : parseFloat(value);
        if (value === '' || !isNaN(numValue!)) {
            onMinMaxChange(sensor.id, numValue, sensor.max_value);
        }
    };

    const handleMaxChange = (value: string) => {
        setMaxValue(value);
        const numValue = value === '' ? null : parseFloat(value);
        if (value === '' || !isNaN(numValue!)) {
            onMinMaxChange(sensor.id, sensor.min_value, numValue);
        }
    };

    return (
        <Box
            sx={{
                p: 1.25,
                borderRadius: 1.5,
                bgcolor: '#F9FAFB',
                border: '1px solid #E5E7EB',
                opacity: sensor.enabled ? 1 : 0.6,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton
                        size="small"
                        onClick={() => setExpanded(!expanded)}
                        sx={{ p: 0.5 }}
                    >
                        {expanded ? (
                            <ExpandLessIcon fontSize="small" />
                        ) : (
                            <ExpandMoreIcon fontSize="small" />
                        )}
                    </IconButton>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
                        <Typography variant="body2" fontWeight={600}>
                            {sensor.name || sensor.type}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {sensor.type} · {sensor.unit}
                        </Typography>
                    </Box>
                </Box>

                <Stack direction="row" spacing={1} alignItems="center">
                    <Chip
                        label={sensor.status}
                        size="small"
                        color={
                            sensor.status === 'normal'
                                ? 'success'
                                : sensor.status === 'warning'
                                ? 'warning'
                                : 'error'
                        }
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

            <Collapse in={expanded}>
                <Stack direction="row" spacing={2} sx={{ mt: 2, px: 4 }}>
                    <TextField
                        label="Min Value"
                        type="number"
                        size="small"
                        value={minValue}
                        onChange={(e) => handleMinChange(e.target.value)}
                        disabled={!isDeviceOnline}
                        sx={{ flex: 1 }}
                        InputProps={{
                            endAdornment: (
                                <Typography variant="caption" color="text.secondary">
                                    {sensor.unit}
                                </Typography>
                            ),
                        }}
                    />
                    <TextField
                        label="Max Value"
                        type="number"
                        size="small"
                        value={maxValue}
                        onChange={(e) => handleMaxChange(e.target.value)}
                        disabled={!isDeviceOnline}
                        sx={{ flex: 1 }}
                        InputProps={{
                            endAdornment: (
                                <Typography variant="caption" color="text.secondary">
                                    {sensor.unit}
                                </Typography>
                            ),
                        }}
                    />
                </Stack>
            </Collapse>
        </Box>
    );
}
