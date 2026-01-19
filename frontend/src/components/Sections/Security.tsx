'use client';
import { Card, CardContent, Typography, Stack, TextField, Box, Button, FormControlLabel, Switch } from '@mui/material';

interface SecurityProps {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    showPassword: boolean;
    onCurrentPasswordChange: (value: string) => void;
    onNewPasswordChange: (value: string) => void;
    onConfirmPasswordChange: (value: string) => void;
    onShowPasswordToggle: (show: boolean) => void;
    onChangePassword: () => void;
}

export const Security = ({
                             currentPassword,
                             newPassword,
                             confirmPassword,
                             showPassword,
                             onCurrentPasswordChange,
                             onNewPasswordChange,
                             onConfirmPasswordChange,
                             onShowPasswordToggle,
                             onChangePassword,
                         }: SecurityProps) => {
    return (
        <Card>
            <CardContent>
                <Typography variant="h6" mb={3}>
                    Security
                </Typography>

                <Stack spacing={2.5}>
                    <TextField
                        fullWidth
                        label="Current Password"
                        type={showPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => onCurrentPasswordChange(e.target.value)}
                    />

                    <TextField
                        fullWidth
                        label="New Password"
                        type={showPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => onNewPasswordChange(e.target.value)}
                    />

                    <TextField
                        fullWidth
                        label="Confirm New Password"
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => onConfirmPasswordChange(e.target.value)}
                    />

                    <FormControlLabel
                        control={
                            <Switch
                                checked={showPassword}
                                onChange={(e) => onShowPasswordToggle(e.target.checked)}
                            />
                        }
                        label="Show password"
                    />

                    <Box display="flex" justifyContent="flex-end" gap={2}>
                        <Button variant="contained" onClick={onChangePassword}>
                            Change Password
                        </Button>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
};
