'use client';

import { Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

interface BackButtonProps {
    label: string;
    onClick: () => void;
}

export const BackButton = ({ label, onClick }: BackButtonProps) => {
    return (
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={onClick} sx={{ mb: 3 }}>
            {label}
        </Button>
    );
};
