'use client';

import { useState } from 'react';
import { Box, Container, Typography, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { UserInfo } from '@/components/Sections/UserInfo';
import { Preferences } from '@/components/Sections/Preferences';
import { Security } from '@/components/Sections/Security';
import { Session } from '@/components/Sections/Session';
import { LoadingScreen } from '@/components/Screens/LoadingScreen';
import { ErrorScreen } from '@/components/Screens/ErrorScreen';
import { logoutAction } from '@/actions/auth';
import { logout } from '@/libs/redux/slices/user';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { Routes } from '@/constants';
import { PreferencesSchema } from '@/interfaces';

export default function ProfilePage() {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const { currentUser, loading } = useSelector((state: RootState) => state.user);

    const [preferences, setPreferencesState] = useState<PreferencesSchema>({
        theme: 'light',
        language: 'en',
        notifications: 'toast',
        displayFormat: 'default',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    if (loading) {
        return <LoadingScreen />;
    }

    if (!currentUser) {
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
        console.log('Update user info:', data);
    };

    const handleSavePreferences = () => {
        console.log('Save preferences:', preferences);
    };

    const handleChangePassword = () => {
        console.log('Change password');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const handleLogout = async () => {
        await logoutAction();
        dispatch(logout());
        router.push(Routes.Login.href);
    };

    return (
        <Box className="profile-page-container">
            <Container maxWidth="lg">
                <Typography variant="h4" mb={4}>
                    Profile
                </Typography>

                <Stack spacing={3}>
                    <UserInfo
                        username={currentUser.name}
                        email={currentUser.email}
                        phone=""
                        registeredAt=""
                        status="active"
                        onUpdate={handleUpdateUserInfo}
                    />

                    <Preferences
                        preferences={preferences}
                        onChange={setPreferencesState}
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
                        lastLogin={new Date().toLocaleString()}
                        onLogout={handleLogout}
                    />
                </Stack>
            </Container>
        </Box>
    );
}
