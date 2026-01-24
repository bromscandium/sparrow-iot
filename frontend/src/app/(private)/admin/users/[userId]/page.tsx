'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Avatar,
    Chip,
    Button,
    CircularProgress,
    Divider,
    Grid,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { deleteUserThunk } from '@/libs/redux/slices/users';
import { userApi } from '@/api/users';
import { UserRead } from '@/interfaces';
import { Routes } from '@/constants';
import { CenteredScreen, BackButton, InfoField, DeleteDialog } from '@/components';

export default function AdminUserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const dispatch = useDispatch<AppDispatch>();
    const userId = Number(params.userId);

    const [user, setUser] = useState<UserRead | null>(null);
    const [loading, setLoading] = useState(true);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const { currentUser } = useSelector((state: RootState) => state.user);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await userApi.getById(userId);
                setUser(data);
            } catch (error) {
                console.error('Failed to fetch user:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [userId]);

    const handleDelete = async () => {
        try {
            await dispatch(deleteUserThunk(userId)).unwrap();
            router.push(Routes.Admin.Users.href);
        } catch (error) {
            console.error('Failed to delete user:', error);
        }
    };

    if (loading) {
        return (
            <CenteredScreen>
                <CircularProgress />
            </CenteredScreen>
        );
    }

    if (!user) {
        return (
            <Box>
                <BackButton label="Back to Users" onClick={() => router.push(Routes.Admin.Users.href)} />
                <Typography>User not found</Typography>
            </Box>
        );
    }

    const isCurrentUser = currentUser?.id === user.id;

    return (
        <Box>
            <BackButton label="Back to Users" onClick={() => router.push(Routes.Admin.Users.href)} />

            <Card>
                <CardContent>
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                        <Box display="flex" alignItems="center" gap={3}>
                            <Avatar
                                sx={{
                                    width: 80,
                                    height: 80,
                                    bgcolor: 'primary.main',
                                    fontSize: 32,
                                }}
                            >
                                {user.name[0]?.toUpperCase()}
                            </Avatar>
                            <Box>
                                <Typography variant="h5" fontWeight="bold">
                                    {user.name}
                                </Typography>
                                <Typography color="text.secondary">{user.email}</Typography>
                                <Chip
                                    label={user.role}
                                    size="small"
                                    color={user.role === 'admin' ? 'warning' : 'default'}
                                    sx={{ mt: 1, textTransform: 'capitalize' }}
                                />
                            </Box>
                        </Box>
                        {!isCurrentUser && (
                            <Button
                                variant="outlined"
                                color="error"
                                startIcon={<DeleteIcon />}
                                onClick={() => setDeleteDialogOpen(true)}
                            >
                                Delete User
                            </Button>
                        )}
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        User Details
                    </Typography>

                    <Grid container spacing={3}>
                        <InfoField label="User ID" value={user.id} />
                        <InfoField label="Email" value={user.email} />
                        <InfoField label="Created At" value={new Date(user.created_at).toLocaleString()} />
                        <InfoField
                            label="Role"
                            value={<span style={{ textTransform: 'capitalize' }}>{user.role}</span>}
                        />
                    </Grid>
                </CardContent>
            </Card>

            <DeleteDialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
                onConfirm={handleDelete}
                title="Delete User"
                itemName={user.name}
            />
        </Box>
    );
}
