'use client';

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
    FormControlLabel,
    Switch,
} from '@mui/material';
import { mockDevices } from '@/data/mockDevices';

type DeviceFormProps = {
    open: boolean;
    onClose: () => void;
};

export function DeviceForm({ open, onClose }: DeviceFormProps) {
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [isOnline, setIsOnline] = useState(true);
    const [orderNumber, setOrderNumber] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newDeviceId = (mockDevices.length + 1).toString();

        mockDevices.push({
            id: newDeviceId,
            name: name || `Device ${newDeviceId}`,
            location: location || 'Home',
            isOnline,
            lastSeen: new Date().toISOString(),
            sensorIds: ['temp-01', 'humid-01', 'light-01', 'press-01'],
        } as any);

        onClose();
        setName('');
        setLocation('');
        setIsOnline(true);
        setOrderNumber('');
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.45)',
                    color: '#111827',
                },
            }}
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
                            />
                            <TextField
                                label="Location"
                                fullWidth
                                size="small"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="Living room, Bedroom, etc."
                            />
                            <TextField
                                label="Order / Purchase number"
                                fullWidth
                                size="small"
                                value={orderNumber}
                                onChange={(e) => setOrderNumber(e.target.value)}
                                placeholder="#123456 or invoice id"
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={isOnline}
                                        onChange={(e) => setIsOnline(e.target.checked)}
                                    />
                                }
                                label="Device online"
                            />
                        </Stack>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained">
                        Add device
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}
