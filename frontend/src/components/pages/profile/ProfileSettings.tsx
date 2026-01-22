'use client';

import { Stack } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { updateUserThunk } from '@/libs/redux/slices/users';
import { logoutThunk } from '@/libs/redux/slices/auth';
import { Routes } from '@/constants';
import { UserInfo } from './UserInfo';
import { Security } from './Security';
import { Session } from './Session';

export const ProfileSettings = () => {
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const { currentUser } = useSelector((state: RootState) => state.user);

    if (!currentUser) return null;

    const handleUpdateUserInfo = (data: { name: string; email: string; phone: string }) => {
        dispatch(updateUserThunk({ id: currentUser.id, data }));
    };

    const handleChangePassword = (_currentPassword: string, _newPassword: string) => {};

    const handleLogout = async () => {
        await dispatch(logoutThunk());
        router.push(Routes.Login.href);
    };

    return (
        <Stack spacing={3}>
            <UserInfo
                name={currentUser.name}
                email={currentUser.email}
                phone={currentUser.phone || ''}
                createdAt={currentUser.createdAt || currentUser.created_at}
                onUpdate={handleUpdateUserInfo}
            />

            <Security onChangePassword={handleChangePassword} />

            <Session onLogout={handleLogout} />
        </Stack>
    );
};
