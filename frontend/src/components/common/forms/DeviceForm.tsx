import { useState } from 'react';
import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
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
                sx={{
                    '& .MuiDialogTitle-root': {
                        backgroundColor: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: 20,
                        padding: '20px 24px 8px',
                        color: '#111827',
                    },
                    '& .MuiDialogContent-root': {
                        backgroundColor: '#FFFFFF',
                        padding: '8px 24px 20px',
                    },
                    '& .MuiDialogActions-root': {
                        backgroundColor: '#FFFFFF',
                        padding: '0 24px 20px',
                    },
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        backgroundColor: '#FFFFFF',
                        '& fieldset': {
                            borderColor: '#E5E7EB',
                            borderWidth: 2,
                        },
                        '&:hover fieldset': {
                            borderColor: '#CBD5E1',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#10B981',
                            borderWidth: 2,
                        },
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: 14,
                        fontWeight: 600,
                        color: '#6B7280',
                        '&.Mui-focused': {
                            color: '#10B981',
                        },
                    },
                    '& .MuiInputBase-input': {
                        fontSize: 15,
                        fontWeight: 500,
                        color: '#111827',
                    },
                }}
            >
                <form onSubmit={handleSubmit}>
                    <DialogTitle>Add new device</DialogTitle>
                    <DialogContent>
                        <Box mt={1}>
                            <Stack spacing={2}>
                                <TextField
                                    label="Device ID"
                                    placeholder="Check the ID on device box"
                                    fullWidth
                                    size="small"
                                    type="number"
                                    value={deviceId}
                                    onChange={(e) => setDeviceId(e.target.value)}
                                    disabled={loading}
                                    required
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
                                />
                                <TextField
                                    label="Location"
                                    placeholder="e.g. Kitchen, Bedroom, Hall"
                                    fullWidth
                                    size="small"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    disabled={loading}
                                />
                                {error && (
                                    <Typography color="error" variant="body2">
                                        {error}
                                    </Typography>
                                )}
                            </Stack>
                        </Box>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose} disabled={loading}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={loading || !deviceId || !name}
                        >
                            {loading ? (
                                <CircularProgress size={20} color="inherit" />
                            ) : (
                                'Add device'
                            )}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>

            <CalibrationToast
                open={showCalibrationToast}
                onClose={() => setShowCalibrationToast(false)}
            />
        </>
    );
};
