'use client';

import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
  Link as MuiLink,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { AuthFieldType, AuthErrors } from '@/helpers/validators';

export interface AuthFieldConfig {
  name: AuthFieldType;
  label: string;
  type: 'text' | 'email' | 'password';
  autoComplete?: string;
}

export interface AuthFormProps {
  title: string;
  subtitle: string;
  fields: AuthFieldConfig[];
  values: Record<string, string>;
  errors: AuthErrors & { general?: string };
  generalError?: string;
  isLoading: boolean;
  submitLabel: string;
  onFieldChange: (field: AuthFieldType, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  footerText: string;
  footerLinkText: string;
  footerLinkHref: string;
}

export const AuthForm = ({
  title,
  subtitle,
  fields,
  values,
  errors,
  generalError,
  isLoading,
  submitLabel,
  onFieldChange,
  onSubmit,
  footerText,
  footerLinkText,
  footerLinkHref,
}: AuthFormProps) => {
  const router = useRouter();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            borderRadius: 3,
            p: 4,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 18px 40px rgba(15, 23, 42, 0.25)',
          }}
        >
          <Typography variant="h5" fontWeight={700} mb={1}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            {subtitle}
          </Typography>

          {generalError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {generalError}
            </Alert>
          )}

          <form onSubmit={onSubmit}>
            <Stack spacing={2.5}>
              {fields.map((field) => (
                <TextField
                  key={field.name}
                  label={field.label}
                  type={field.type}
                  fullWidth
                  size="small"
                  value={values[field.name] || ''}
                  onChange={(e) => onFieldChange(field.name, e.target.value)}
                  error={!!errors[field.name]}
                  helperText={errors[field.name]}
                  required
                  disabled={isLoading}
                  autoComplete={field.autoComplete}
                />
              ))}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 1 }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  submitLabel
                )}
              </Button>
            </Stack>
          </form>

          <Box mt={3} display="flex" justifyContent="center" gap={1}>
            <Typography variant="body2" color="text.secondary">
              {footerText}
            </Typography>
            <MuiLink
              component="button"
              type="button"
              variant="body2"
              sx={{ fontWeight: 600 }}
              onClick={() => router.push(footerLinkHref)}
              disabled={isLoading}
            >
              {footerLinkText}
            </MuiLink>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
