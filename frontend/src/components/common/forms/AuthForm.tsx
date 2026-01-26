'use client';

import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Link as MuiLink,
  Alert,
  CircularProgress,
} from '@mui/material';
import { keyframes } from '@mui/system';
import { useRouter } from 'next/navigation';
import { AuthFieldType, AuthErrors } from '@/helpers/validators';

const gradientAnimation = keyframes`
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
`;

const iconSvgDataUrl = `data:image/svg+xml,${encodeURIComponent(`<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="512" height="512"><path d="M0 0 C5.14214012 4.19240448 9.28913358 8.90635662 12.9609375 14.4140625 C15.59393912 15.00314083 18.10879595 15.43385397 20.7734375 15.7890625 C34.98391694 18.03794461 48.30825587 23.20658652 57.9609375 34.4140625 C57.9609375 35.0740625 57.9609375 35.7340625 57.9609375 36.4140625 C56.18589844 37.06761719 56.18589844 37.06761719 54.375 37.734375 C45.78606979 40.94795124 37.48722118 44.06643989 29.9609375 49.4140625 C29.12304688 50.00832031 28.28515625 50.60257812 27.421875 51.21484375 C12.70311086 62.30950131 5.48280261 77.42903298 0.99609375 94.921875 C0.73988754 95.91395462 0.48368134 96.90603424 0.2197113 97.92817688 C-2.38234247 108.3083223 -4.19834803 118.79481588 -5.93728638 129.34790039 C-18.22592445 203.4900223 -18.22592445 203.4900223 -45.0390625 231.4140625 C-46.16937225 232.76380033 -47.2946145 234.11780257 -48.4140625 235.4765625 C-62.16583628 251.22917172 -83.41754332 263.41617804 -103.0390625 270.4140625 C-104.0290625 270.4140625 -105.0190625 270.4140625 -106.0390625 270.4140625 C-100.94470841 276.74580492 -95.74053403 282.96472447 -90.4140625 289.1015625 C-89.85807373 289.74391846 -89.30208496 290.38627441 -88.72924805 291.0480957 C-86.3890565 293.7443051 -84.03639399 296.41695913 -81.6171875 299.04296875 C-80.65039062 300.09291016 -79.6640625 301.1640625 -78.015625 302.8984375 C-77.37109375 303.89875 -77.0390625 304.4140625 -77.0390625 304.4140625 C-78.19817289 307.89139367 -81.8515625 309.7265625 -83.93359375 310.83984375 C-86.0390625 311.4140625 -88.0078125 310.828125 -94.7265625 304.4765625 C-99.67354727 298.90992774 -106.54296875 290.41015625 -110.80786133 284.88769531 C-113.9455058 280.78594159 -116.28754467 277.88337177 -121.3894043 276.51635742 C-125.16240801 276.20902087 -128.81813075 276.18068798 -132.6015625 276.2890625 C-139.6996108 276.28125 -146.0390625 276.4140625 -146.0390625 276.4140625 C-143.52422362 280.67077777 -138.48718262 289.17984009 -117.0390625 324.4140625 C-118.19817289 327.89139367 -121.8515625 329.7265625 -123.93359375 330.83984375 C-126.0390625 331.4140625 -128.02001953 330.67089844 -135.1015625 321.3515625 C-150.61572266 296.59765625 -163.0390625 277.4140625 -166.1171875 278.25390625 C-188.55846104 284.2327657 -207.13675623 282.90314758 -228.0390625 272.4140625 C-239.77617753 285.83897937 -259.3515625 306.8515625 -261.71117401 309.34087372 C-295.51107774 344.77908406 -315.79072571 345.71075439 -340.75590515 342.89447021 C-351.51660156 344.02294922 -360.66577148 354.68139648 -370.75732422 362.30957031 C-379.79576363 363.3173929 -398.0390625 361.4140625 -398.0390625 361.4140625 C-396.42089075 358.00576313 -382.7890625 342.2265625 -366.69873047 323.32373047 C-348.3515625 301.6640625 -292.86328125 236.703125 -288.42700195 231.70361328 C-284.70822734 227.67009053 -281.8515625 219.0390625 -231.0390625 127.4140625 C-214.70703125 108.3046875 -196.0390625 89.4140625 -160.7265625 63.5390625 C-148.0390625 57.7890625 -139.1862793 46.53320312 -72.71484375 -10.3671875 C-47.92328688 -18.58712984 -21.37463423 -15.47461413 0 0 Z" fill="#ffffff" transform="translate(426.0390625,82.5859375)"/></svg>`)}`;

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
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
      }}
    >
      <Box
        sx={{
          flex: 1,
          background: 'linear-gradient(-45deg, #10B981, #059669, #047857, #34D399)',
          backgroundSize: '400% 400%',
          animation: `${gradientAnimation} 15s ease infinite`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: { xs: 4, md: 6 },
          minHeight: { xs: '200px', md: 'auto' },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80%',
            height: '80%',
            backgroundImage: `url("${iconSvgDataUrl}")`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.08,
            pointerEvents: 'none',
          }}
        />

        <Typography
          variant="h2"
          sx={{
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: { xs: 36, md: 48 },
            textAlign: 'center',
            mb: 2,
            position: 'relative',
            zIndex: 1,
          }}
        >
          Sparrow IoT
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: 400,
            fontSize: { xs: 16, md: 20 },
            textAlign: 'center',
            fontStyle: 'italic',
            position: 'relative',
            zIndex: 1,
          }}
        >
          Security is not a luxury
        </Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          bgcolor: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: { xs: 3, md: 6 },
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 400 }}>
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
        </Box>
      </Box>
    </Box>
  );
};
