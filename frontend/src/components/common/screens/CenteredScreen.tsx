'use client';

import { Box, SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';

interface CenteredLayoutProps {
  children: ReactNode;
  minHeight?: string;
  sx?: SxProps<Theme>;
}

export const CenteredScreen = ({ children, minHeight = '70vh', sx }: CenteredLayoutProps) => {
  return (
    <Box
      sx={{
        minHeight,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};
