import { useState } from 'react';
import {
    Box,
    Stack,
    Typography,
    TextField,
    Chip,
    Button,
    CircularProgress,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

type GeneralSectionProps = {
    name: string;
    location: string;
    isOnline: boolean;
    onNameChange: (value: string) => void;
    onLocationChange: (value: string) => void;
    onConnect?: () => Promise<boolean>;
};

export function GeneralSection({
    name,
    location,
    isOnline,
    onNameChange,
    onLocationChange,
    onConnect,
}: GeneralSectionProps) {
    const [isConnecting, setIsConnecting] = useState(false);
    const [connectionMessage, setConnectionMessage] = useState<string | null>(null);

    const handleConnect = async () => {
        setIsConnecting(true);
        setConnectionMessage(null);

        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));

            if (onConnect) {
                const success = await onConnect();
                setConnectionMessage(success ? 'Connected successfully!' : 'Connection failed. Please try again.');
            } else {
                const success = Math.random() > 0.5;
                setConnectionMessage(success ? 'Connected successfully!' : 'Connection failed. Device not responding.');
            }
        } catch {
            setConnectionMessage('Connection failed. Please check your network.');
        } finally {
            setIsConnecting(false);
        }
    };

    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                General
            </Typography>

            <Stack spacing={2.5} mb={3}>
                <TextField
                    label="Device name"
                    fullWidth
                    size="small"
                    value={name}
                    onChange={(e) => onNameChange(e.target.value)}
                />
                <TextField
                    label="Location"
                    fullWidth
                    size="small"
                    value={location}
                    onChange={(e) => onLocationChange(e.target.value)}
                />
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}
                >
                    <Typography variant="body2" color="text.secondary">
                        Status
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                        {!isOnline && (
                            <Button
                                size="small"
                                variant="outlined"
                                onClick={handleConnect}
                                disabled={isConnecting}
                                startIcon={
                                    isConnecting ? (
                                        <CircularProgress size={14} color="inherit" />
                                    ) : (
                                        <RefreshIcon fontSize="small" />
                                    )
                                }
                                sx={{
                                    textTransform: 'none',
                                    fontSize: 12,
                                    py: 0.5,
                                    px: 1.5,
                                }}
                            >
                                {isConnecting ? 'Connecting...' : 'Try to connect'}
                            </Button>
                        )}
                        <Chip
                            label={isOnline ? 'Online' : 'Offline'}
                            size="small"
                            color={isOnline ? 'success' : 'default'}
                        />
                    </Stack>
                </Box>
                {connectionMessage && (
                    <Typography
                        variant="caption"
                        sx={{
                            color: connectionMessage.includes('success') ? 'success.main' : 'error.main',
                            mt: 0.5,
                            display: 'block',
                            textAlign: 'right',
                        }}
                    >
                        {connectionMessage}
                    </Typography>
                )}
            </Stack>
        </>
    );
}
