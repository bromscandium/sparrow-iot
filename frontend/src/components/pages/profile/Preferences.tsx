import { Card, CardContent, Typography, Stack, TextField, MenuItem, Box, Button } from '@mui/material';
import { UserPreferences } from '@/interfaces';

interface PreferencesProps {
    preferences: UserPreferences;
    onChange: (key: keyof UserPreferences, value: string) => void;
    onSave: () => void;
}

export const Preferences = ({ preferences, onChange, onSave }: PreferencesProps) => {
    return (
        <Card>
            <CardContent>
                <Typography variant="h6" mb={3}>Interface Settings</Typography>

                <Stack spacing={2.5}>
                    <TextField
                        select
                        fullWidth
                        label="Language"
                        value={preferences.language}
                        onChange={(e) => onChange('language', e.target.value)}
                    >
                        <MenuItem value="en">English</MenuItem>
                        <MenuItem value="sk">Slovak</MenuItem>
                    </TextField>

                    <TextField
                        select
                        fullWidth
                        label="Notifications Display"
                        value={preferences.notifications}
                        onChange={(e) => onChange('notifications', e.target.value)}
                    >
                        <MenuItem value="toast">Toast</MenuItem>
                        <MenuItem value="email">Email</MenuItem>
                    </TextField>

                    <TextField
                        select
                        fullWidth
                        label="Display Format"
                        value={preferences.displayFormat}
                        onChange={(e) => onChange('displayFormat', e.target.value)}
                    >
                        <MenuItem value="default">Default</MenuItem>
                        <MenuItem value="compact">Compact</MenuItem>
                    </TextField>

                    <Box display="flex" justifyContent="flex-end">
                        <Button variant="contained" onClick={onSave}>
                            Save Preferences
                        </Button>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
};
