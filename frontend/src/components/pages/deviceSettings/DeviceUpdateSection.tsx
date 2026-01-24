import { Box, Stack, Typography, Switch, Chip } from '@mui/material';

type DeviceUpdateSectionProps = {
    lastSeen: string | null;
    autoUpdate: boolean;
    onAutoUpdateChange: (value: boolean) => void;
};

export function DeviceUpdateSection({ lastSeen, autoUpdate, onAutoUpdateChange }: DeviceUpdateSectionProps) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                Device update
            </Typography>

            <Stack spacing={1.5}>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Box>
                        <Typography variant="body2" fontWeight={600}>
                            Firmware
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {lastSeen ? `Last seen ${new Date(lastSeen).toLocaleString()}` : 'Never connected'}
                        </Typography>
                    </Box>
                    <Chip
                        label="v1.0.0"
                        size="small"
                        sx={{ fontFamily: 'monospace' }}
                    />
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography variant="body2" fontWeight={600}>
                            Auto-update firmware
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Automatically install stable updates when the device is idle.
                        </Typography>
                    </Box>
                    <Switch
                        checked={autoUpdate}
                        onChange={(e) => onAutoUpdateChange(e.target.checked)}
                    />
                </Box>
            </Stack>
        </>
    );
}
