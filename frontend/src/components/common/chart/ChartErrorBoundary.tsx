'use client';

import { Component, ErrorInfo, ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import ShowChartIcon from '@mui/icons-material/ShowChart';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ChartErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Chart rendering error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            height: '100%',
            minHeight: 80,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            bgcolor: 'action.hover',
            borderRadius: 2,
          }}
        >
          <ShowChartIcon sx={{ fontSize: 24, color: 'text.disabled' }} />
          <Typography variant="caption" color="text.secondary">
            Chart unavailable
          </Typography>
        </Box>
      );
    }

    return this.props.children;
  }
}
