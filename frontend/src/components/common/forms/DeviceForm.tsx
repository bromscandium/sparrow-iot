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
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { createDeviceThunk } from '@/libs/redux/slices/devices';
import { AppDispatch } from '@/libs/redux/store';

type DeviceFormProps = {
    open: boolean;
    onClose: () => void;
};

export const DeviceForm = ({ open, onClose }: DeviceFormProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await dispatch(createDeviceThunk({
                name: name || 'New Device',
                location: location || '',
            })).unwrap();

            onClose();
            setName('');
            setLocation('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create device');
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        if (!loading) {
            onClose();
            setName('');
            setLocation('');
            setError(null);
        }
    };

    return (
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
                                label="Device name"
                                fullWidth
                                size="small"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={loading}
                                required
                            />
                            <TextField
                                label="Location"
                                fullWidth
                                size="small"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="Living room, Bedroom, etc."
                                disabled={loading}
                            />
                            {error && (
                                <Box sx={{ color: 'error.main', fontSize: 14 }}>
                                    {error}
                                </Box>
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
                        disabled={loading}
                        startIcon={loading ? <CircularProgress size={16} /> : null}
                    >
                        {loading ? 'Adding...' : 'Add device'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};
