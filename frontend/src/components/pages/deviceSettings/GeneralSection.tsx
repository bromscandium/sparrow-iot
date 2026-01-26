import { Box, Stack, Typography, TextField, Chip } from '@mui/material';

type GeneralSectionProps = {
    name: string;
    location: string;
    isOnline: boolean;
    onNameChange: (value: string) => void;
    onLocationChange: (value: string) => void;
};

export function GeneralSection({
    name,
    location,
    isOnline,
    onNameChange,
    onLocationChange,
}: GeneralSectionProps) {
    return (
        <>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
                General
            </Typography>

            <Stack spacing={2.5} mb={3}>
                <TextField
                    label="Device name"
                    fullWidth
                    size="small"
                    value={name}
                    onChange={(e) => onNameChange(e.target.value)}
                />
                <TextField
                    label="Location"
                    placeholder="e.g. Kitchen, Bedroom, Hall"
                    fullWidth
                    size="small"
                    value={location}
                    onChange={(e) => onLocationChange(e.target.value)}
                />

            </Stack>
        </>
    );
}
