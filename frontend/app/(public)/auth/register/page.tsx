'use client';

import { useState } from 'react';
import {
    Box,
    Button,
    Container,
    Stack,
    TextField,
    Typography,
    Paper,
    Link as MuiLink,
    IconButton,
    InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useRouter } from 'next/navigation';

type LocalUser = {
    username: string;
    email: string;
    password: string;
};

const STORAGE_KEY = 'iot-user';

export default function RegisterPage() {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const user: LocalUser = { username, email, password };

        const json = JSON.stringify(user);
        console.log('REGISTER SAVE JSON:', json);
        window.localStorage.setItem(STORAGE_KEY, json);

        const check = window.localStorage.getItem(STORAGE_KEY);
        console.log('REGISTER CHECK FROM LS:', check);

        router.push('/profile');
    };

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
                        Create your account
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                        Sign up to start managing your devices.
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
                            <TextField
                                label="Username"
                                fullWidth
                                size="small"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                            <TextField
                                label="Email"
                                type="email"
                                fullWidth
                                size="small"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <TextField
                                label="Password"
                                fullWidth
                                size="small"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label="toggle password visibility"
                                                onClick={() =>
                                                    setShowPassword((prev) => !prev)
                                                }
                                                edge="end"
                                            >
                                                {showPassword ? (
                                                    <VisibilityOff />
                                                ) : (
                                                    <Visibility />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                sx={{ mt: 1 }}
                            >
                                Register
                            </Button>
                        </Stack>
                    </form>

                    <Box
                        mt={3}
                        display="flex"
                        justifyContent="center"
                        gap={1}
                    >
                        <Typography variant="body2" color="text.secondary">
                            Already have an account?
                        </Typography>
                        <MuiLink
                            component="button"
                            type="button"
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                            onClick={() => router.push('/auth/login')}
                        >
                            Log in
                        </MuiLink>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}
