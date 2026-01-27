import { useState } from 'react';
import { Box, Card, CardContent, Typography, Pagination } from '@mui/material';
import type { SensorReading } from '@/interfaces';

interface RecentReadingsProps {
    readings: SensorReading[];
    unit: string;
    statusColor?: string;
}

const ITEMS_PER_PAGE = 20;

export const RecentReadings = ({ readings, unit, statusColor = '#10B981' }: RecentReadingsProps) => {
    const [page, setPage] = useState(1);

    // Sort by timestamp descending (most recent first)
    const sortedReadings = [...readings].sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    const totalPages = Math.ceil(sortedReadings.length / ITEMS_PER_PAGE);
    const paginatedReadings = sortedReadings.slice(
        (page - 1) * ITEMS_PER_PAGE,
        page * ITEMS_PER_PAGE
    );

    const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
        setPage(value);
    };

    return (
        <Card
            className="no-hover"
            sx={{
                height: 600,
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid #E5E7EB',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
            }}
        >
            <CardContent sx={{
                flex: 1,
                overflow: 'auto',
                p: 2.5,
                display: 'flex',
                flexDirection: 'column',
            }}>
                <Typography variant="h6" mb={2}>Recent Readings</Typography>
                {readings.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                        No readings available.
                    </Typography>
                ) : (
                    <>
                        <Box
                            sx={{
                                flex: 1,
                                overflow: 'auto',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 1.5,
                                '@keyframes slideIn': {
                                    from: {
                                        opacity: 0,
                                        transform: 'translateY(-10px)',
                                    },
                                    to: {
                                        opacity: 1,
                                        transform: 'translateY(0)',
                                    },
                                },
                            }}
                        >
                            {paginatedReadings.map((reading, index) => (
                                <Box
                                    key={reading.timestamp}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        p: 2,
                                        borderRadius: 2,
                                        backgroundColor: '#F9FAFB',
                                        transition: 'all 0.2s ease',
                                        animation: index === 0 && page === 1 ? 'slideIn 0.3s ease-out' : 'none',
                                        '&:hover': {
                                            backgroundColor: `${statusColor}08`,
                                        },
                                    }}
                                >
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="body2" fontWeight={600} color="text.primary">
                                            {reading.value} {unit}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {new Date(reading.timestamp).toLocaleString()}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                        {totalPages > 1 && (
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, pt: 2, borderTop: '1px solid #E5E7EB' }}>
                                <Pagination
                                    count={totalPages}
                                    page={page}
                                    onChange={handlePageChange}
                                    color="primary"
                                    size="small"
                                />
                            </Box>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    );
};
