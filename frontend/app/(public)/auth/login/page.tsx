'use client';

import { useState } from 'react';
import {
    Box,
    Button,
    Container,
    Stack,
    TextField,
    Typography,
    Link as MuiLink,
    Paper,
} from '@mui/material';
import { useRouter } from 'next/navigation';

type LocalUser = {
    username: string;
    email: string;
    password: string;
};

const STORAGE_KEY = 'iot-user';

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (typeof window === 'undefined') return;

        const raw = window.localStorage.getItem(STORAGE_KEY);
        console.log('LOGIN RAW FROM LS:', raw);

        if (!raw) {
            setError('User not found. Please register first.');
            return;
        }

        let user: LocalUser;
        try {
            user = JSON.parse(raw) as LocalUser;
        } catch (e) {
            console.error('LOGIN PARSE ERROR:', e);
            setError('Stored user data is corrupted.');
            return;
        }

        console.log('LOGIN USER OBJECT:', user);
        console.log('LOGIN TYPED EMAIL:', email);
        console.log('LOGIN TYPED PASSWORD:', password);

        if (user.email !== email || user.password !== password) {
            console.log(
                'LOGIN MISMATCH:',
                'stored email =',
                user.email,
                'stored password =',
                user.password,
            );
            setError('Invalid email or password.');
            return;
        }

        console.log('LOGIN SUCCESS, redirecting to /devices/1');
        router.push('/devices/1');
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
                        Log in to your account
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                        Enter your credentials to access your devices.
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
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
                                type="password"
                                fullWidth
                                size="small"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                error={!!error}
                                helperText={error || ''}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                sx={{ mt: 1 }}
                            >
                                Log in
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
                            Not registered yet?
                        </Typography>
                        <MuiLink
                            component="button"
                            type="button"
                            variant="body2"
                            sx={{ fontWeight: 600 }}
                            onClick={() => router.push('/auth/register')}
                        >
                            Create an account
                        </MuiLink>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
}
