'use client';

import { Box, Skeleton } from '@mui/material';

interface ChartSkeletonProps {
  height?: number;
}

export function ChartSkeleton({ height = 200 }: ChartSkeletonProps) {
  return (
    <Box
      sx={{
        height,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        p: 2,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Skeleton variant="text" width={120} height={24} />
        <Skeleton variant="rounded" width={200} height={32} />
      </Box>
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 1 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="rectangular"
            width="100%"
            height={`${Math.random() * 60 + 40}%`}
            sx={{ borderRadius: 1 }}
          />
        ))}
      </Box>
    </Box>
  );
}
