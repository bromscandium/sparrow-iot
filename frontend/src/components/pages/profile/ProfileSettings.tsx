'use client';

import { Stack } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { updateUser, logout } from '@/libs/redux/slices/user';
import { logoutAction } from '@/actions/auth';
import { Routes } from '@/constants';
import { UserPreferences } from '@/interfaces';
import { UserInfo } from './UserInfo';
import { Preferences } from '@/components';
import { Security } from './Security';
import { Session } from './Session';

export const ProfileSettings = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const { currentUser } = useSelector((state: RootState) => state.user);

    if (!currentUser) return null;

    const handleUpdateUserInfo = (data: { name: string; email: string; phone: string }) => {
        dispatch(updateUser(data));
    };

    const handlePreferenceChange = (key: keyof UserPreferences, value: string) => {
        dispatch(updateUser({ preferences: { [key]: value } }));
    };

    const handleSavePreferences = () => {
        console.log('Preferences saved:', currentUser.preferences);
    };

    const handleChangePassword = (currentPassword: string, newPassword: string) => {
        console.log('Change password:', { currentPassword, newPassword });
    };

    const handleLogout = async () => {
        await logoutAction();
        dispatch(logout());
        router.push(Routes.Login.href);
    };

    return (
        <Stack spacing={3}>
            <UserInfo
                name={currentUser.name}
                email={currentUser.email}
                phone={currentUser.phone || ''}
                createdAt={currentUser.createdAt}
                onUpdate={handleUpdateUserInfo}
            />

            <Preferences
                preferences={currentUser.preferences}
                onChange={handlePreferenceChange}
                onSave={handleSavePreferences}
            />

            <Security onChangePassword={handleChangePassword} />

            <Session
                lastLogin={new Date().toLocaleString()}
                onLogout={handleLogout}
            />
        </Stack>
    );
};
