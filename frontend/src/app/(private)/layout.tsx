'use client';

import {Box} from '@mui/material';
import {Sidebar} from '@/components/common/sidebar/Sidebar';

export default function PrivateLayout({
                                        children,
                                      }: {
  children: React.ReactNode;
}) {
  return (
    <Box sx={{display: 'flex', bgcolor: 'background.default', minHeight: '100vh'}}>
      <Sidebar/>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: 'background.default',
          ml: {xs: 0, md: '280px'},
          pt: {xs: 10, md: 3},
          px: 3,
          pb: 3,
        }}
      >
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}