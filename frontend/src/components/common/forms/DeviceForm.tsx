import { useState } from 'react';
import {
    Box,
    Button,
    Dialog,
    TextField,
    Stack,
    CircularProgress,
    Typography,
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { createDeviceThunk } from '@/libs/redux/slices/devices';
import { AppDispatch } from '@/libs/redux/store';
import { CalibrationToast } from '@/components/common/toast';

type DeviceFormProps = {
    open: boolean;
    onClose: () => void;
};

export const DeviceForm = ({ open, onClose }: DeviceFormProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const [deviceId, setDeviceId] = useState('');
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showCalibrationToast, setShowCalibrationToast] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const id = parseInt(deviceId, 10);
        if (isNaN(id) || id <= 0) {
            setError('Please enter a valid Device ID');
            return;
        }

        setLoading(true);

        try {
            await dispatch(createDeviceThunk({
                id,
                name: name || `Device ${id}`,
                location: location || '',
            })).unwrap();

            handleClose();
            setShowCalibrationToast(true);
        } catch (err: unknown) {
            const errorMessage = err && typeof err === 'object' && 'message' in err
                ? (err as { message: string }).message
                : 'Failed to add device';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        if (!loading) {
            onClose();
            setDeviceId('');
            setName('');
            setLocation('');
            setError(null);
        }
    };

    return (
        <>
            <Dialog
                open={open}
                onClose={handleClose}
                maxWidth="sm"
                fullWidth
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 2,
                            boxShadow: 'none',
                            bgcolor: '#FFFFFF',
                            color: '#111827',
                        },
                    },
                }}
            >
                <form onSubmit={handleSubmit}>
                    <Box sx={{ p: 3 }}>
                        <Typography variant="subtitle1" fontWeight={600} mb={2}>
                            Add new device
                        </Typography>

                        <Stack spacing={2.5}>
                            <TextField
                                label="Device ID"
                                placeholder="Check the ID on device box"
                                fullWidth
                                size="small"
                                type="text"
                                inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                                value={deviceId}
                                onChange={(e) => setDeviceId(e.target.value.replace(/\D/g, ''))}
                                disabled={loading}
                                required
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: '#FFFFFF',
                                        '& fieldset': { borderColor: '#E5E7EB' },
                                        '&:hover fieldset': { borderColor: '#9CA3AF' },
                                    },
                                    '& .MuiInputBase-input': { color: '#111827' },
                                }}
                            />
                            <TextField
                                label="Device name"
                                placeholder="e.g. Living Room Sensor"
                                fullWidth
                                size="small"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={loading}
                                required
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: '#FFFFFF',
                                        '& fieldset': { borderColor: '#E5E7EB' },
                                        '&:hover fieldset': { borderColor: '#9CA3AF' },
                                    },
                                    '& .MuiInputBase-input': { color: '#111827' },
                                }}
                            />
                            <TextField
                                label="Location"
                                placeholder="e.g. Kitchen, Bedroom, Hall"
                                fullWidth
                                size="small"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                disabled={loading}
                                sx={{
                                    '& .MuiOutlinedInput-root': {
                                        bgcolor: '#FFFFFF',
                                        '& fieldset': { borderColor: '#E5E7EB' },
                                        '&:hover fieldset': { borderColor: '#9CA3AF' },
                                    },
                                    '& .MuiInputBase-input': { color: '#111827' },
                                }}
                            />
                            {error && (
                                <Typography color="error" variant="body2">
                                    {error}
                                </Typography>
                            )}
                        </Stack>

                        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end', gap: 1.5 }}>
                            <Button
                                variant="outlined"
                                onClick={handleClose}
                                disabled={loading}
                                sx={{
                                    boxShadow: 'none',
                                    borderColor: '#10B981',
                                    color: '#10B981',
                                    '&:hover': {
                                        boxShadow: 'none',
                                        bgcolor: '#10B981',
                                        color: '#FFFFFF',
                                        borderColor: '#10B981',
                                    },
                                }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={loading || !deviceId || !name}
                                sx={{
                                    boxShadow: 'none',
                                    bgcolor: '#10B981',
                                    color: '#FFFFFF',
                                    border: '2px solid #10B981',
                                    '&:hover': {
                                        boxShadow: 'none',
                                        bgcolor: 'transparent',
                                        color: '#10B981',
                                        borderColor: '#10B981',
                                    },
                                    '&.Mui-disabled': {
                                        boxShadow: 'none',
                                        bgcolor: '#9CA3AF',
                                        color: '#FFFFFF',
                                        borderColor: '#9CA3AF',
                                    },
                                }}
                            >
                                {loading ? (
                                    <CircularProgress size={20} color="inherit" />
                                ) : (
                                    'Add device'
                                )}
                            </Button>
                        </Box>
                    </Box>
                </form>
            </Dialog>

            <CalibrationToast
                open={showCalibrationToast}
                onClose={() => setShowCalibrationToast(false)}
            />
        </>
    );
};
