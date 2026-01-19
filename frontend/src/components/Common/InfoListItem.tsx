'use client';

import { Box, Typography, SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';

interface InfoListItemProps {
  label: string;
  value: ReactNode;
  capitalize?: boolean;
  sx?: SxProps<Theme>;
}

export const InfoListItem = ({ label, value, capitalize = false, sx }: InfoListItemProps) => {
  return (
    <Box className="info-item" sx={sx}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      {typeof value === 'string' ? (
        <Typography
          variant="body2"
          fontWeight={600}
          sx={capitalize ? { textTransform: 'capitalize' } : undefined}
        >
          {value}
        </Typography>
      ) : (
        value
      )}
    </Box>
  );
};
