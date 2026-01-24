'use client';

import { Box, Typography } from '@mui/material';

interface ListInfoProps {
    filtered: number;
    total: number;
    itemName?: string;
}

export const ListInfo = ({ filtered, total, itemName = 'items' }: ListInfoProps) => {
    return (
        <Box mt={2}>
            <Typography variant="body2" color="text.secondary">
                Showing {filtered} of {total} {itemName}
            </Typography>
        </Box>
    );
};
