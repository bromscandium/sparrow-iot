'use client';

import { useEffect, useState } from 'react';
import { Box, Container, Typography, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { UserInfo } from '@/components/Sections/UserInfo';
import { Preferences } from '@/components/Sections/Preferences';
import { Security } from '@/components/Sections/Security';
import { Session } from '@/components/Sections/Session';
import { LoadingScreen } from '@/components/Screens/LoadingScreen';
import { ErrorScreen } from '@/components/Screens/ErrorScreen';

const USER_STORAGE_KEY = 'iot-user';
const PREFS_STORAGE_KEY = 'iot-user-preferences';

type UserData = {
    username: string;
    email: string;
    phone: string;
    registeredAt: string;
    status: 'active' | 'inactive';
    lastLogin: string;
};

type PreferencesState = {
    theme: 'light' | 'dark';
    language: string;
    notifications: 'toast' | 'email';
    displayFormat: 'default' | 'compact';
};

export default function ProfilePage() {
    const router = useRouter();

    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);

    const [userData, setUserData] = useState<UserData | null>(null);
    const [preferences, setPreferences] = useState<PreferencesState>({
        theme: 'light',
        language: 'en',
        notifications: 'toast',
        displayFormat: 'default',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    useEffect(() => {
        setIsLoading(true);
        setIsError(false);

        try {
            if (typeof window === 'undefined') {
                setIsLoading(false);
                return;
            }

            const rawUser = window.localStorage.getItem(USER_STORAGE_KEY);
            const rawPrefs = window.localStorage.getItem(PREFS_STORAGE_KEY);

            if (rawUser) {
                const stored = JSON.parse(rawUser) as Partial<UserData> & {
                    password?: string;
                };

                const user: UserData = {
                    username: stored.username ?? 'johndoe',
                    email: stored.email ?? 'john.doe@example.com',
                    phone: stored.phone ?? '+421 123 456 789',
                    registeredAt: stored.registeredAt ?? '2024-01-15',
                    status: (stored.status as UserData['status']) ?? 'active',
                    lastLogin: stored.lastLogin ?? new Date().toISOString(),
                };

                setUserData(user);
            } else {
                const defaultUser: UserData = {
                    username: 'johndoe',
                    email: 'john.doe@example.com',
                    phone: '+421 123 456 789',
                    registeredAt: '2024-01-15',
                    status: 'active',
                    lastLogin: '2025-12-13 15:30',
                };
                setUserData(defaultUser);
            }

            if (rawPrefs) {
                const storedPrefs = JSON.parse(rawPrefs) as PreferencesState;
                setPreferences((prev) => ({ ...prev, ...storedPrefs }));
            }

            setIsLoading(false);
        } catch (e) {
            console.error('Failed to load profile from localStorage', e);
            setIsError(true);
            setIsLoading(false);
        }
    }, []);

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError || !userData) {
        return (
            <ErrorScreen
                title="Profile unavailable"
                description="We couldn't load your profile right now. Please try again later."
                onRetry={() => window.location.reload()}
            />
        );
    }

    const handleUpdateUserInfo = (data: {
        username: string;
        email: string;
        phone: string;
    }) => {
        const updated: UserData = {
            ...userData,
            ...data,
        };

        setUserData(updated);

        if (typeof window !== 'undefined') {
            try {
                const raw = window.localStorage.getItem(USER_STORAGE_KEY);
                const base = raw ? JSON.parse(raw) : {};
                window.localStorage.setItem(
                    USER_STORAGE_KEY,
                    JSON.stringify({ ...base, ...updated }),
                );
            } catch (e) {
                console.error('Failed to save user info to localStorage', e);
            }
        }
    };

    const handleSavePreferences = () => {
        if (typeof window !== 'undefined') {
            try {
                window.localStorage.setItem(
                    PREFS_STORAGE_KEY,
                    JSON.stringify(preferences),
                );
            } catch (e) {
                console.error('Failed to save preferences to localStorage', e);
            }
        }
    };

    const handleChangePassword = () => {
        if (typeof window !== 'undefined') {
            try {
                const raw = window.localStorage.getItem(USER_STORAGE_KEY);
                const base = raw ? JSON.parse(raw) : {};
                window.localStorage.setItem(
                    USER_STORAGE_KEY,
                    JSON.stringify({ ...base, password: newPassword }),
                );
            } catch (e) {
                console.error('Failed to save password to localStorage', e);
            }
        }

        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleLogout = () => {
        router.push('/auth/login');
    };

    const handleLogoutAllSessions = () => {
        router.push('/auth/login');
    };

    return (
        <Box className="profile-page-container">
            <Container maxWidth="lg">
                <Typography variant="h4" mb={4}>
                    Profile
                </Typography>

                <Stack spacing={3}>
                    <UserInfo
                        username={userData.username}
                        email={userData.email}
                        phone={userData.phone}
                        registeredAt={userData.registeredAt}
                        status={userData.status}
                        onUpdate={handleUpdateUserInfo}
                    />

                    <Preferences
                        preferences={preferences}
                        onChange={setPreferences}
                        onSave={handleSavePreferences}
                    />

                    <Security
                        currentPassword={currentPassword}
                        newPassword={newPassword}
                        confirmPassword={confirmPassword}
                        showPassword={showPassword}
                        onCurrentPasswordChange={setCurrentPassword}
                        onNewPasswordChange={setNewPassword}
                        onConfirmPasswordChange={setConfirmPassword}
                        onShowPasswordToggle={setShowPassword}
                        onChangePassword={handleChangePassword}
                    />

                    <Session
                        lastLogin={userData.lastLogin}
                        onLogout={handleLogout}
                        onLogoutAllSessions={handleLogoutAllSessions}
                    />
                </Stack>
            </Container>
        </Box>
    );
}
