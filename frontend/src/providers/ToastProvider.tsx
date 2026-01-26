'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Snackbar, Alert, AlertColor, Typography, Box, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface Toast {
  id: number;
  message: string;
  title?: string;
  severity: AlertColor;
}

interface ToastContextType {
  showToast: (message: string, severity?: AlertColor, title?: string) => void;
  showAlert: (message: string, title?: string) => void;
  showSuccess: (message: string, title?: string) => void;
  showError: (message: string, title?: string) => void;
  showInfo: (message: string, title?: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

const toastColors: Record<AlertColor, string> = {
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

export const ToastProvider = ({ children }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, severity: AlertColor = 'info', title?: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, severity, title }]);
  }, []);

  const showAlert = useCallback((message: string, title?: string) => {
    showToast(message, 'warning', title);
  }, [showToast]);

  const showSuccess = useCallback((message: string, title?: string) => {
    showToast(message, 'success', title);
  }, [showToast]);

  const showError = useCallback((message: string, title?: string) => {
    showToast(message, 'error', title);
  }, [showToast]);

  const showInfo = useCallback((message: string, title?: string) => {
    showToast(message, 'info', title);
  }, [showToast]);

  const handleClose = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, showAlert, showSuccess, showError, showInfo }}>
      {children}
      {toasts.map((toast, index) => (
        <Snackbar
          key={toast.id}
          open={true}
          autoHideDuration={6000}
          onClose={() => handleClose(toast.id)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          sx={{ mb: index * 10 }}
        >
          <Box
            sx={{
              bgcolor: toastColors[toast.severity],
              color: '#FFFFFF',
              borderRadius: 2,
              minWidth: 320,
              maxWidth: 400,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', p: 2 }}>
              <Box sx={{ flex: 1 }}>
                {toast.title && (
                  <Typography variant="subtitle1" fontWeight={600} sx={{ color: '#FFFFFF', mb: 0.5 }}>
                    {toast.title}
                  </Typography>
                )}
                <Typography variant="body2" sx={{ color: '#FFFFFF', opacity: toast.title ? 0.9 : 1 }}>
                  {toast.message}
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={() => handleClose(toast.id)}
                sx={{ color: '#FFFFFF', ml: 1, opacity: 0.8, '&:hover': { opacity: 1 } }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Snackbar>
      ))}
    </ToastContext.Provider>
  );
};
