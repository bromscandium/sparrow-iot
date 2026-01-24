'use client';

import { useEffect, useState, useMemo } from 'react';
import { Box, Typography, Chip, Avatar, IconButton, CircularProgress } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { fetchUsersThunk } from '@/libs/redux/slices/users';
import { Routes } from '@/constants';
import { CenteredScreen } from '@/components';
import { SearchBar, DataTable, ListInfo, Column } from '@/components/common/search';
import { UserRead } from '@/interfaces';

export default function AdminUsersPage() {
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const { users, loading } = useSelector((state: RootState) => state.user);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        dispatch(fetchUsersThunk());
    }, [dispatch]);

    const filteredUsers = useMemo(() => {
        if (!searchQuery.trim()) return users;
        const query = searchQuery.toLowerCase();
        return users.filter(
            (user) =>
                user.name.toLowerCase().includes(query) ||
                user.email.toLowerCase().includes(query)
        );
    }, [users, searchQuery]);

    const handleViewUser = (userId: number) => {
        router.push(`${Routes.Admin.Users.href}/${userId}`);
    };

    const columns: Column<UserRead>[] = [
        {
            id: 'user',
            label: 'User',
            render: (user) => (
                <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 36, height: 36 }}>
                        {user.name[0]?.toUpperCase()}
                    </Avatar>
                    <Typography fontWeight={500}>{user.name}</Typography>
                </Box>
            ),
        },
        {
            id: 'email',
            label: 'Email',
            render: (user) => user.email,
        },
        {
            id: 'role',
            label: 'Role',
            render: (user) => (
                <Chip
                    label={user.role}
                    size="small"
                    color={user.role === 'admin' ? 'warning' : 'default'}
                    sx={{ textTransform: 'capitalize' }}
                />
            ),
        },
        {
            id: 'created',
            label: 'Created',
            render: (user) => new Date(user.created_at).toLocaleDateString(),
        },
        {
            id: 'actions',
            label: 'Actions',
            align: 'right',
            render: (user) => (
                <IconButton
                    size="small"
                    onClick={() => handleViewUser(user.id)}
                    title="View user details"
                >
                    <VisibilityIcon fontSize="small" />
                </IconButton>
            ),
        },
    ];

    if (loading && users.length === 0) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight="bold" mb={4}>
                User Management
            </Typography>

            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search users by name or email..."
            />

            <DataTable
                columns={columns}
                data={filteredUsers}
                keyExtractor={(user) => user.id}
                emptyMessage="No users found."
                searchQuery={searchQuery}
            />

            <ListInfo filtered={filteredUsers.length} total={users.length} itemName="users" />
        </Box>
    );
}
