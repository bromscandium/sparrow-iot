'use client';

import { Stack } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { updateUserThunk } from '@/libs/redux/slices/users';
import { UserInfo } from './UserInfo';
import { Security } from './Security';

export const ProfileSettings = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { currentUser } = useSelector((state: RootState) => state.user);

    if (!currentUser) return null;

    const handleUpdateUserInfo = (data: { name: string; email: string }) => {
        dispatch(updateUserThunk({ id: currentUser.id, data }));
    };

    const handleChangePassword = (_currentPassword: string, _newPassword: string) => {};

    return (
        <Stack spacing={3}>
            <UserInfo
                name={currentUser.name}
                email={currentUser.email}
                createdAt={currentUser.created_at}
                onUpdate={handleUpdateUserInfo}
            />

            <Security onChangePassword={handleChangePassword} />
        </Stack>
    );
};
