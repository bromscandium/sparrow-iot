import { Snackbar, Alert, AlertTitle } from '@mui/material';

type CalibrationToastProps = {
    open: boolean;
    onClose: () => void;
};

export function CalibrationToast({ open, onClose }: CalibrationToastProps) {
    return (
        <Snackbar
            open={open}
            autoHideDuration={10000}
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert
                onClose={onClose}
                severity="info"
                variant="filled"
                sx={{ width: '100%', maxWidth: 400 }}
            >
                <AlertTitle>Calibration Required</AlertTitle>
                Please calibrate your sensor thresholds in device settings.
                Gas sensors (MQ5, MQ9) require at least 24 hours of calibration in fresh air for accurate readings.
            </Alert>
        </Snackbar>
    );
}
