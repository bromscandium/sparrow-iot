import { Card, CardContent, Typography, Button } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';

interface SessionProps {
    onLogout: () => void;
}

export const Session = ({ onLogout }: SessionProps) => {
    return (
        <Card>
            <CardContent>
                <Typography variant="h6" mb={2}>Session</Typography>
                <Button
                    variant="outlined"
                    color="error"
                    fullWidth
                    startIcon={<LogoutIcon />}
                    onClick={onLogout}
                >
                    Logout
                </Button>
            </CardContent>
        </Card>
    );
};
