import { Card, CardContent, Typography, Stack, Box, Button, Divider } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

interface SessionProps {
    lastLogin: string;
    onLogout: () => void;
}

export const Session = ({ lastLogin, onLogout }: SessionProps) => {
    return (
        <Card>
            <CardContent>
                <Typography variant="h6" mb={3}>Session</Typography>

                <Stack spacing={2}>
                    <Box>
                        <Typography variant="body2" color="text.secondary" mb={0.5}>
                            Current Session
                        </Typography>
                        <Box display="flex" alignItems="center" gap={1}>
                            <Box
                                sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    backgroundColor: '#10B981',
                                }}
                            />
                            <Typography variant="body1">Active</Typography>
                        </Box>
                    </Box>

                    <Box>
                        <Typography variant="body2" color="text.secondary" mb={0.5}>
                            Last Login
                        </Typography>
                        <Typography variant="body1">{lastLogin}</Typography>
                    </Box>

                    <Divider />

                    <Button
                        variant="outlined"
                        color="error"
                        startIcon={<LogoutIcon />}
                        onClick={onLogout}
                    >
                        Logout
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    );
};
