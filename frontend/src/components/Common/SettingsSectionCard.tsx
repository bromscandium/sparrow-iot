'use client';

import { Card, CardContent, Typography, Box } from '@mui/material';
import { ReactNode } from 'react';

interface SettingsSectionCardProps {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}

export const SettingsSectionCard = ({ title, children, actions }: SettingsSectionCardProps) => {
  return (
    <Card>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6">{title}</Typography>
          {actions}
        </Box>
        {children}
      </CardContent>
    </Card>
  );
};
