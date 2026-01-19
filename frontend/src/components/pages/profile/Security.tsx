import { useState } from 'react';
import { Card, CardContent, Typography, Stack, TextField, Box, Button, FormControlLabel, Switch } from '@mui/material';

interface SecurityProps {
    onChangePassword: (currentPassword: string, newPassword: string) => void;
}

export const Security = ({ onChangePassword }: SecurityProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = () => {
        if (newPassword === confirmPassword) {
            onChangePassword(currentPassword, newPassword);
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        }
    };

    return (
        <Card>
            <CardContent>
                <Typography variant="h6" mb={3}>Security</Typography>

                <Stack spacing={2.5}>
                    <TextField
                        fullWidth
                        label="Current Password"
                        type={showPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                    <TextField
                        fullWidth
                        label="New Password"
                        type={showPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                    <TextField
                        fullWidth
                        label="Confirm New Password"
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={showPassword}
                                onChange={(e) => setShowPassword(e.target.checked)}
                            />
                        }
                        label="Show password"
                    />
                    <Box display="flex" justifyContent="flex-end">
                        <Button variant="contained" onClick={handleSubmit}>
                            Change Password
                        </Button>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
};
