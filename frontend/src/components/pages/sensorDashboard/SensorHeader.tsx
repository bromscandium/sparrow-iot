import { Box, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

interface SensorHeaderProps {
    onBack: () => void;
}

export const SensorHeader = ({ onBack }: SensorHeaderProps) => {
    return (
        <Box display="flex" alignItems="center" mb={2} pt={2}>
            <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={onBack}
            >
                Back
            </Button>
        </Box>
    );
};
