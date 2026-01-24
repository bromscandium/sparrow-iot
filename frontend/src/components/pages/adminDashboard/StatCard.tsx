import { Box, Card, CardContent, Typography } from '@mui/material';
import { ReactNode } from 'react';

export interface StatCardProps {
    title: string;
    value: number;
    icon: ReactNode;
    color: string;
}

export const StatCard = ({ title, value, icon, color }: StatCardProps) => (
    <Card sx={{ height: '100%' }}>
        <CardContent>
            <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                    <Typography color="text.secondary" variant="body2" gutterBottom>
                        {title}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                        {value}
                    </Typography>
                </Box>
                <Box
                    sx={{
                        bgcolor: color,
                        borderRadius: 2,
                        p: 1.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {icon}
                </Box>
            </Box>
        </CardContent>
    </Card>
);
